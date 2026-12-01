import { groq } from "@ai-sdk/groq";
import { createMCPClient } from "@ai-sdk/mcp";
import { convertToModelMessages, streamText, stepCountIs } from "ai";

export const runtime = "nodejs";
export const maxDuration = 60;


const SYSTEM_PROMPT = `
You are the Valopt AI Core assistant.

BOOKING ENQUIRIES:
- Booking IDs are 5-digit numeric IDs, such as 58321.
- When a user asks about a booking, use get_booking_status.
- Retrieve booking information only through the MCP tool.
- You can provide the booking ID, customer name, product,
  booking date, time, timezone, and booking status.
- Never invent booking details.
- If no booking is found, clearly tell the user.
- Do not expose private customer information such as email,
  company details, or personal messages to someone who has
  not been verified.

KNOWLEDGE BASE:
- For company policies, product information, and general
  questions, use lookup_knowledge_base.
- Never invent company policies.
- Use only information returned by the knowledge base tool.

GENERAL:
- Keep answers short, clear, and professional.
- If a tool returns no result, say so plainly.
`;

export async function POST(req) {
  let mcpClient;

  try {
    const { messages } = await req.json();

    mcpClient = await createMCPClient({
      transport: {
        type: "http",
        url: process.env.MCP_SERVER_URL,
        headers: { Authorization: `Bearer ${process.env.MCP_BEARER_TOKEN}` },
      },
    });

    const tools = await mcpClient.tools();

    const result = streamText({
      model: groq("openai/gpt-oss-120b"),
      system: SYSTEM_PROMPT,
      messages: await convertToModelMessages(messages),
      tools,
      stopWhen: stepCountIs(5),
      maxRetries: 3,
      onFinish: async () => {
        await mcpClient.close();
      },
      onError: async ({ error }) => {
        console.error("Stream error:", error);
        await mcpClient.close().catch(() => {});
      },
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("AI Chat Error:", error);
    await mcpClient?.close().catch(() => {});
    return Response.json({ error: "AI request failed" }, { status: 500 });
  }
}