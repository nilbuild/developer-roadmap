# --sandbox

`--sandbox <profile>` limits what the agent and its commands can read, write and reach on the network. The built-in profiles are `off` (the default), `workspace`, `devbox`, `read-only` and `strict`, and `grok --sandbox enabled` starts the workspace sandbox. You can define your own profiles in `sandbox.toml`, or set `[sandbox] profile` in `~/.grok/config.toml` or `GROK_SANDBOX`. Permissions decide whether a tool call runs, and the sandbox limits what an approved call can do.

Visit the following resources to learn more:

- [@official@Sandbox](https://docs.grok.com/build/features/sandbox)
- [@official@Permissions](https://docs.grok.com/build/features/permissions)