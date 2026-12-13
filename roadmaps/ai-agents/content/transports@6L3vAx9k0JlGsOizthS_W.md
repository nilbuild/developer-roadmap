# Transports

A transport is how MCP messages travel between client and server. stdio runs the server as a local process and exchanges messages through standard input and output. Streamable HTTP is used for remote servers over the network. Since the 2026-07-28 specification, the protocol is stateless, so remote servers can run behind load balancers like any web API.

Visit the following resources to learn more:

- [@official@Layer](https://modelcontextprotocol.io/docs/learn/architecture#layers)
