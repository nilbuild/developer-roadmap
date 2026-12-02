# GitHub Actions

You can run Grok Build CLI inside a GitHub Actions workflow to review code, fix lint errors or update docs automatically. The workflow installs the CLI and runs `grok -p` with `--always-approve`, using `XAI_API_KEY` stored as a repository secret. Restricted autonomy, where CI handles commits and pushes, is recommended for production.

Visit the following resources to learn more:

- [@official@Headless & scripting](https://docs.grok.com/build/cli/headless-scripting#headless-mode)
- [@article@Cursor CLI in GitHub Actions](https://shattered.io/cursor-cli-github-actions-headless-agent-2026/)