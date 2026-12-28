# keyof Operator

The `keyof` operator produces the type of an object's keys. These can be strings, numbers, or symbols. For example, `keyof { name: string; 0: number }` is `"name" | 0`.

A string index signature such as `{ [key: string]: boolean }` gives `keyof` the type `string | number` because JavaScript treats `obj[0]` and `obj["0"]` as the same property.

Visit the following resources to learn more:

- [@official@keyof Type Operator](https://www.typescriptlang.org/docs/handbook/2/keyof-types.html#handbook-content)
