# Type Compatibility

Type compatibility is a mechanism in TypeScript that determines whether one type can be assigned to another based on the structure of the types. Unlike languages that use nominal typing where compatibility is based on explicit declarations, TypeScript uses structural typing to compare members. To be assignable, the source type must have all the required members of the target type, with compatible types; the names of the types themselves do not matter. For example, a variable of type `{ name: string; owner: string }` can be assigned to `{ name: string }`, but not the other way around.

Visit the following resources to learn more:

- [@official@Type Compatibility](https://www.typescriptlang.org/docs/handbook/type-compatibility.html)