# Adding / Updating

To add a submodule to a repository, use `git submodule add https://github.com/user/submodule-repo.git`, which is the typical format for specifying the URL of the submodule repository. This clones the submodule into a new folder and records its current commit in the main repository. `git submodule update --init` checks out the recorded commit, for example after cloning the main repository or pulling changes. To move a submodule to the latest commit of its remote branch, run `git submodule update --remote` and commit the change in the main repository. If the URL of a submodule has changed, run `git submodule sync` first.

Visit the following resources to learn more:

- [@article@Git submodules](https://www.atlassian.com/git/tutorials/git-submodule)
- [@article@Working with submodules](https://github.blog/open-source/git/working-with-submodules/)