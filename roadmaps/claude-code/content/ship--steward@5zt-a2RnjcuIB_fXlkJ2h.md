# /ship and /steward

`/ship` and `/steward` are slash commands that take a pull request from local changes to the end of review. `/ship` commits and pushes your work, and opens a pull request if the branch has none. It then reviews the change in the same session and fixes the real problems it finds. After that it watches the pull request, handling CI failures, merge conflicts and review comments until the PR is merged or closed. `/steward` does only the watching part, for a branch that already has an open pull request, and skips the review step. Neither command merges the pull request, and Claude never starts them on its own: you type them yourself.

Visit the following resources to learn more:

- [@official@Ship changes with /ship](https://code.claude.com/docs/en/ship-command)
- [@official@Claude Ship](https://code.claude.com/docs/en/claude-ship)
- [@official@PR Steward](https://code.claude.com/docs/en/pr-steward)
- [@article@Claude Ship lets Claude approve routine PRs](https://thenewstack.io/anthropic-claude-ship-approvals/)