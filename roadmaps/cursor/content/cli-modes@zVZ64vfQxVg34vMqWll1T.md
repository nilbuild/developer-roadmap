# CLI Modes

CLI modes control how much the agent can do without asking. Normal mode asks before anything not already allowed, Plan mode drafts a plan and only lets the plan file change until you approve it, Auto mode lets a classifier approve safe tool calls, and Always-approve skips permission prompts. `Shift+Tab` cycles through them, and `/plan`, `/auto` and `/always-approve` switch directly. Set a default with `permission_mode` under `[ui]` in `~/.grok/config.toml`, and add `--allow` and `--deny` rules for specific tools.

Visit the following resources to learn more:

- [@official@Permissions](https://docs.grok.com/build/features/permissions)
- [@official@Modes and commands](https://docs.grok.com/build/modes-and-commands)