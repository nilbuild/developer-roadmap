# MCP

MCP (Model Context Protocol) connects Grok Build to external tools and data sources such as issue trackers, databases and design tools. You configure servers in `.cursor/mcp.json` for a project or `~/.cursor/mcp.json` globally, using stdio, SSE or Streamable HTTP transports. The Grok Build CLI reads `[mcp_servers.<name>]` tables in `~/.grok/config.toml` instead. Grok Build asks for approval before running MCP tools, and remote servers can use OAuth.

Visit the following resources to learn more:

- [@official@Model context protocol (MCP)](https://docs.grok.com/build/agents-window/mcp)
- [@article@Cursor MCP — A 5-Minute Quick Start Guide](https://medium.com/@levi_yehuda/cursor-mcp-a-5-minute-quick-start-guide-3c6f214557d5)
- [@video@How to Use MCP Servers in Cursor](https://www.youtube.com/watch?v=5s-lvoJpMTY)