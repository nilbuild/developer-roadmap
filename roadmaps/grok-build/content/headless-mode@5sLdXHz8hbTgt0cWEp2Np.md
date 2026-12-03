# Headless Mode

Headless mode runs the agent without the interactive interface, using `grok -p "prompt"` (the `--single` flag). Add `--always-approve` to approve tool use without prompts. You choose plain text, JSON or streaming JSON output with `--output-format`, which makes results easy to use in scripts. In CI, authenticate with the `XAI_API_KEY` environment variable.

Visit the following resources to learn more:

- [@official@Headless & scripting](https://docs.grok.com/build/cli/headless-scripting)
- [@official@Output formats](https://docs.grok.com/build/cli/headless-scripting#output-formats)
- [@article@Cursor CLI: Headless, Terminal-Native Coding](https://www.learncursor.dev/guides/cursor-cli)