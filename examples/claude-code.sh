#!/usr/bin/env bash
set -euo pipefail

# Register the official dagen life MCP server in Claude Code.
# Generate a scoped token inside the game:
#   https://dagen.life/?open=settings&open=setting/agents

if [[ -z "${DAGEN_TOKEN:-}" ]]; then
  echo "Set DAGEN_TOKEN first:" >&2
  echo "  DAGEN_TOKEN=your_token_here ./examples/claude-code.sh" >&2
  exit 1
fi

claude mcp add --transport http dagen 'https://dagen.life/mcp' \
  --header "Authorization: Bearer ${DAGEN_TOKEN}"

echo "Added 'dagen' MCP server to Claude Code."
