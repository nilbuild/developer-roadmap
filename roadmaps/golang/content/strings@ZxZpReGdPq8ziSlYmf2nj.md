# Strings

A Go string is an immutable sequence of bytes. It can hold arbitrary data, including UTF-8 text. Indexing a string gives you a single byte. A `for range` loop decodes UTF-8 and gives you each rune and its starting byte index. To work with the individual bytes in a mutable slice, convert the string to `[]byte`.

Visit the following resources to learn more:

- [@official@String](https://go.dev/blog/strings)
- [@official@Go Specification: String types](https://go.dev/ref/spec#String_types)
- [@article@Golang Quick Reference: Strings. Introduction](https://medium.com/@golangda/golang-quick-reference-strings-0d68bb036c29)
