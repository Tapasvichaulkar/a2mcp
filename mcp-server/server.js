
import express from "express";
import dotenv from "dotenv";
import { timingSafeEqual } from "node:crypto";

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";

import { connectDB } from "./config/database.js";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5001;
const TOKEN = process.env.MCP_BEARER_TOKEN;

// Authentication middleware
function authenticate(req, res, next) {
  // Allow local testing when authentication is disabled
  if (process.env.MCP_AUTH_ENABLED === "false") {
    return next();
  }

  const authHeader = req.headers.authorization || "";
  const expected = `Bearer ${TOKEN}`;

  const providedBuffer = Buffer.from(authHeader);
  const expectedBuffer = Buffer.from(expected);

  if (
    !TOKEN ||
    providedBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(providedBuffer, expectedBuffer)
  ) {
    return res.status(401).json({
      error: "Unauthorized. Invalid bearer token."
    });
  }

  next();
}

// Create MCP server and register tools
function createMCPServer(db) {
  const server = new McpServer({
    name: "valopt-a2mcp-server",
    version: "1.0.0"
  });

  // TOOL 1: Get booking status
  server.registerTool(
    "get_booking_status",
    {
      title: "Get Booking Status",
      description:
        "Find a customer's booking using their booking ID. Returns booking details and current status.",
      inputSchema: {
        bookingId: z
          .string()
          .min(1)
          .describe("Booking ID, for example BK1001")
      },
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        openWorldHint: false
      }
    },
    async ({ bookingId }) => {
      const booking = await db.collection("bookings").findOne(
        { bookingId },
        {
          projection: {
            _id: 0,
            bookingId: 1,
            customerName: 1,
            status: 1,
            bookingDate: 1,
            guests: 1
          }
        }
      );

      if (!booking) {
        return {
          content: [
            {
              type: "text",
              text: `No booking found with ID ${bookingId}.`
            }
          ]
        };
      }

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(booking, null, 2)
          }
        ]
      };
    }
  );

  // TOOL 2: Search knowledge base
  server.registerTool(
    "lookup_knowledge_base",
    {
      title: "Search Knowledge Base",
      description:
        "Search active knowledge-base articles by title, category, content or keywords.",
      inputSchema: {
        query: z
          .string()
          .min(2)
          .describe("Question or search keywords")
      },
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        openWorldHint: false
      }
    },
    async ({ query }) => {
      const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const searchRegex = new RegExp(safeQuery, "i");

      const articles = await db
        .collection("knowledge_base")
        .find({
          active: true,
          $or: [
            { title: searchRegex },
            { content: searchRegex },
            { category: searchRegex },
            { keywords: searchRegex }
          ]
        })
        .project({
          _id: 0,
          slug: 1,
          title: 1,
          category: 1,
          content: 1,
          keywords: 1
        })
        .limit(5)
        .toArray();

      if (articles.length === 0) {
        return {
          content: [
            {
              type: "text",
              text: `No knowledge-base articles found for "${query}".`
            }
          ]
        };
      }

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(articles, null, 2)
          }
        ]
      };
    }
  );

  return server;
}

// MCP endpoint
app.post("/mcp", authenticate, async (req, res) => {
  let transport;

  try {
    const db = await connectDB();
    const server = createMCPServer(db);

    transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
      enableJsonResponse: true
    });

    res.on("close", () => {
      transport?.close();
    });

    await server.connect(transport);

    await transport.handleRequest(req, res, req.body);
  } catch (error) {
    console.error("MCP Server Error:", error);

    if (!res.headersSent) {
      res.status(500).json({
        error: "Internal MCP server error"
      });
    }
  }
});

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "Valopt A2MCP Server is running",
    endpoint: "/mcp",
    status: "online"
  });
});

// Start server
async function startServer() {
  try {
    if (!TOKEN) {
      throw new Error("MCP_BEARER_TOKEN is missing from .env");
    }

    await connectDB();

    console.log(
      "MCP Auth Enabled:",
      process.env.MCP_AUTH_ENABLED !== "false"
    );

    app.listen(PORT, () => {
      console.log(`MCP Server running at http://localhost:${PORT}`);
      console.log(`MCP endpoint: http://localhost:${PORT}/mcp`);
      console.log("MongoDB connected successfully!");
    });
  } catch (error) {
    console.error("Failed to start MCP server:", error.message);
    process.exit(1);
  }
}

startServer();
