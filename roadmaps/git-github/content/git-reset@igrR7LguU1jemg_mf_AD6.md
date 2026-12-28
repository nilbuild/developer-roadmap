# git reset

With a commit as its argument, `git reset` moves the current branch to that commit. The default mode is `--mixed`, which also resets the staging area and keeps your working files intact. Use `--soft` to keep changes staged. Be careful with `--hard`, which can discard local changes. To unstage a single file without moving the branch or changing the file, run `git reset -- notes.txt`.

Visit the following resources to learn more:

- [@article@git reset](https://www.atlassian.com/git/tutorials/undoing-changes/git-reset)
- [@course@git reset, step by step (Interactive Lesson)](https://gitualize.com/commands/git-reset)
- [@video@Git Reset | How to Use Git Reset | Learn Git](https://www.youtube.com/watch?v=s1idhUiCk38)