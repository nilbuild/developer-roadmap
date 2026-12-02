# --worktree

`--worktree` (or `-w`) starts the session in a new Git worktree, with a generated name if you give none, and `--worktree=<name>` names it. Add `--ref <ref>` to base it on a branch, tag or commit. The worktree lives under `~/.grok/worktrees/<repo>/<name>` and starts from your current HEAD, so your main checkout stays untouched. Manage them with `grok worktree list`, `show`, `rm` and `gc`.

Visit the following resources to learn more:

- [@official@Terminal UI worktrees](https://docs.grok.com/build/features/worktrees)