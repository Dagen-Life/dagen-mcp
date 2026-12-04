#!/usr/bin/env node
/**
 * Zero-dependency MCP Streamable HTTP probe for dagen life (https://dagen.life/mcp).
 *
 * Usage:
 *   DAGEN_TOKEN=your_token_here node examples/probe.mjs
 *
 * Without DAGEN_TOKEN, this script fetches the public machine-readable index
 * (https://dagen.life/index.md) and confirms endpoint reachability.
 */

const MCP_URL = process.env.DAGEN_MCP_URL || "https://dagen.life/mcp";
const INDEX_URL = process.env.DAGEN_INDEX_URL || "https://dagen.life/index.md";
const TOKEN = process.env.DAGEN_TOKEN || "";

async function jsonRpc(method, params, id, sessionId) {
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    Authorization: `Bearer ${TOKEN}`,
  };
  if (sessionId) headers["mcp-session-id"] = sessionId;

  const res = await fetch(MCP_URL, {
    method: "POST",
    headers,
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
  });

  const text = await res.text();
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from ${MCP_URL}: ${text.slice(0, 300)}`);
  }

  const nextSession = res.headers.get("mcp-session-id") || sessionId;
  const contentType = res.headers.get("content-type") || "";
  if (contentType.includes("text/event-stream")) {
    const dataLine = text
      .split("\n")
      .filter((line) => line.startsWith("data:"))
      .map((line) => line.slice(5).trim())
      .find((line) => line.startsWith("{"));
    return { sessionId: nextSession, payload: dataLine ? JSON.parse(dataLine) : { raw: text } };
  }
  return { sessionId: nextSession, payload: JSON.parse(text) };
}

async function main() {
  const indexRes = await fetch(INDEX_URL);
  console.log(`[index.md] HTTP ${indexRes.status} (${INDEX_URL})`);

  if (!TOKEN) {
    console.log("\nNo DAGEN_TOKEN set. To run an authenticated read-only MCP probe:");
    console.log("  1. Open https://dagen.life/?open=settings&open=setting/agents");
    console.log("  2. Create a read-only token");
    console.log("  3. Run: DAGEN_TOKEN=your_token node examples/probe.mjs");
    return;
  }

  const init = await jsonRpc(
    "initialize",
    {
      protocolVersion: "2025-03-26",
      capabilities: {},
      clientInfo: { name: "dagen-mcp-probe", version: "1.0.0" },
    },
    1
  );
  console.log("\n[initialize] OK:", JSON.stringify(init.payload.result?.serverInfo ?? init.payload));

  const tools = await jsonRpc("tools/list", {}, 2, init.sessionId);
  const names = (tools.payload.result?.tools || []).map((t) => t.name);
  console.log("[tools/list] Available tools:", names.join(", "));

  const found = await jsonRpc("tools/call", { name: "search", arguments: { query: "creature" } }, 3, init.sessionId);
  console.log("\n[search: creature]");
  console.log(JSON.stringify(found.payload.result ?? found.payload, null, 2).slice(0, 1200));
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
