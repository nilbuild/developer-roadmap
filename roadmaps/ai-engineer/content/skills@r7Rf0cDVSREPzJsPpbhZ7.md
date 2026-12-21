# MCP Skills

MCP Skills is an extension to the Model Context Protocol that lets a server publish Agent Skills, folders with a `SKILL.md` file and supporting files that teach a model how to do a task with that server. Clients list the available skills with `skills/list`, fetch one with `skills/get` and read its files as resources with `skill://` URIs. The host loads a skill only when a task needs it and asks for approval before using it, which keeps context small and keeps the instructions up to date with the server. Support in SDKs and hosts is still rolling out.

Visit the following resources to learn more:

- [@official@MCP Skills extension overview](https://modelcontextprotocol.io/extensions/skills/overview)
- [@official@Agent Skills specification](https://agentskills.io/specification)
- [@video@The BIGGEST MCP Upgrade In 2 Years Just Dropped](https://www.youtube.com/watch?v=jVTyW6gosOE)