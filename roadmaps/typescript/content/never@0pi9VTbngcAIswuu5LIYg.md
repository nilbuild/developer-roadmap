# Never Type

A function with return type `never` cannot finish normally. It might throw an error or run forever. TypeScript infers `never` for an arrow function like `const fail = () => { throw new Error(); }`, but a function declaration with the same body can infer `void`. Write `function fail(): never { throw new Error(); }` to make the contract explicit.

You can also use `never` to check that a switch handles every member of a discriminated union. Assign the remaining value to a variable of type `never` in the default branch. If you add a new member and forget its case, the assignment fails to compile.

Visit the following resources to learn more:

- [@official@Never Type](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-never-type)
