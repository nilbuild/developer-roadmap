# Readonly

The `Readonly<T>` utility type prevents assignments to the properties of `T` through that type. The check is shallow. Given `const data: Readonly<{ tags: string[] }> = { tags: [] }`, TypeScript rejects `data.tags = []` but allows `data.tags.push("new")`. Use `readonly string[]` for the array itself to prevent that mutation too.

Visit the following resources to learn more:

- [@official@Readonly Properties](https://www.typescriptlang.org/docs/handbook/2/objects.html#readonly-properties)
