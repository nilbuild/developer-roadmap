# git commit --amend

Use `git commit --amend` to replace the latest commit with a new one. By default, Git takes the file contents from the staging area. For example, if you forgot to include a file, run `git add notes.txt` followed by `git commit --amend --no-edit` to keep the commit message. Any other staged changes go into the replacement commit too. Coordinate with collaborators before amending a commit they may have pulled.

Visit the following resources to learn more:

- [@article@Changing a commit message](https://docs.github.com/en/enterprise-cloud@latest/pull-requests/committing-changes-to-your-project/creating-and-editing-commits/changing-a-commit-message)
- [@article@Rewriting history](https://www.atlassian.com/git/tutorials/rewriting-history)
- [@video@Git Amend Tutorial: Rewrite Git History](https://www.youtube.com/watch?v=q53umU5vMkk)