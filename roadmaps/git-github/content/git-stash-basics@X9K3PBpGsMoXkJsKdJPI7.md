# Git Stash Basics

Use `git stash push` to set aside staged and unstaged changes to tracked files while you switch tasks. By default, untracked files stay in your working directory. Use `git stash push -u` to include them. When you return, `git stash pop` reapplies the changes and removes the stash entry if it succeeds. If there is a conflict, the entry stays in the stash.

Visit the following resources to learn more:

- [@article@Git stash](https://www.atlassian.com/git/tutorials/saving-changes/git-stash)
- [@article@A practical guide to using the git stash command](https://opensource.com/article/21/4/git-stash)
- [@course@git stash, step by step (Interactive Lesson)](https://gitualize.com/commands/git-stash)