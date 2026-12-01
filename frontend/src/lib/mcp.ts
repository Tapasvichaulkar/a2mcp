import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

export async function callMcpTool(name: string, args: Record<string, unknown>) {
  const url = process.env.MCP_SERVER_URL ?? "http://localhost:5001/mcp";
  const token = process.env.MCP_BEARER_TOKEN;

  const transport = new StreamableHTTPClientTransport(new URL(url), {
    requestInit: {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    },
  });
  const client = new Client({ name: "valopt-frontend", version: "1.0.0" });

  try {
    await client.connect(transport);
    const result = await client.callTool({ name, arguments: args });
    const content = result.content as { type: string; text?: string }[];
    return content.find((c) => c.type === "text")?.text ?? "";
  } finally {
    await client.close().catch(() => {});
  }
}