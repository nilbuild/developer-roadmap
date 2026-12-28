# Git Attributes

Git attributes are settings stored in the `.gitattributes` file, controlling how Git handles files in your repository. Each line pairs a path pattern, such as `*.txt`, with one or more attributes. They can control line endings (`text`, `eol`), how changes are shown and merged (`diff`, `merge`), and which files are left out of archives (`export-ignore`). The `filter` attribute converts file contents: its clean command runs when a file is staged, and its smudge command runs when it is checked out, which is how Git LFS works. Attributes can't ignore files. This is what `.gitignore` is for.

Visit the following resources to learn more:

- [@official@Customizing Git - Git Attributes](https://git-scm.com/book/en/v2/Customizing-Git-Git-Attributes)
- [@opensource@gitattributes/gitattributes](https://github.com/gitattributes/gitattributes)
- [@article@The benefits of git attributes and how to set them up](https://medium.com/@cloudwala/the-benefits-of-git-attributes-and-how-to-set-them-up-87f90251b8e0)