# Void Type

A function explicitly declared with a `void` return type can finish without returning a value. Returning a number from its body is a type error.

A callback typed as `() => void` lets the caller ignore the result. For example, `const log: () => void = () => 42` is valid, but TypeScript gives the expression `log()` the type `void`, so the caller cannot use it as a number.

Visit the following resources to learn more:

- [@official@void - TypeScript Docs](https://www.typescriptlang.org/docs/handbook/2/functions.html#void)
