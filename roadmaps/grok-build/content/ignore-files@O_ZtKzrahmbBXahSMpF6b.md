# Ignore Files

A `.cursorignore` file in the project root lists files and folders that Grok Build should keep out of AI context. Grok Build already skips `.env` files, `.git/` and lock files, and it respects `.gitignore`. Ignored files are blocked from the agent, but terminal commands and MCP tools run outside these controls and may still read them. This file applies to the editor and the Agents Window, and the TUI docs list no equivalent.

Visit the following resources to learn more:

- [@official@Ignore files](https://docs.grok.com/build/agents-window/help/customization/ignore-files)
- [@article@Cursor Ignore File (.cursorignore): Syntax and Setup](https://fast.io/resources/cursor-ignore-file/)