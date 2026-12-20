# Memory Management

Go's memory management is largely automatic: the compiler uses escape analysis at compile time to decide whether a variable lives on the stack (fast, reclaimed automatically when the function returns) or on the heap (slower, reclaimed by the garbage collector). Understanding allocation patterns and avoiding unintended references, such as leaked goroutines or ever-growing global collections, helps write efficient, scalable Go programs.

Visit the following resources to learn more:

- [@official@The Go Memory Model](https://go.dev/ref/mem)
- [@official@Go FAQ: How do I know whether a variable is allocated on the heap or the stack?](https://go.dev/doc/faq#stack_or_heap)
- [@official@Go Compiler Source: Escape Analysis (escape.go)](https://tip.golang.org/src/cmd/compile/internal/escape/escape.go)
- [@article@An overview of memory management in Go](https://medium.com/safetycultureengineering/an-overview-of-memory-management-in-go-9a72ec7c76a8)
- [@article@How Go Manages Memory and Why It's So Efficient](https://medium.com/@siddharthnarayan/how-go-manages-memory-and-why-its-so-efficient-68c13133ba1c)