# --hard

`git reset --hard` moves the branch pointer to a specified commit and resets both the staging area and working directory to match it exactly. Uncommitted changes to tracked files get permanently discarded. The commits after that point disappear from the branch, but can usually still be recovered for a while with the help of `git reflog`. This is one of the more destructive Git commands, so it should be used carefully.

Visit the following resources to learn more:

- [@official@--hard documentation](https://git-scm.com/docs/git-reset#Documentation/git-reset.txt---hard)