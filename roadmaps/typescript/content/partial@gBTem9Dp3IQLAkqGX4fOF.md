# Partial Type

The `Partial<Type>` utility type in TypeScript constructs a type where all properties of the original `Type` are set to optional. This means that when you use `Partial<Type>`, you can create objects that only include a subset of the properties defined in the original `Type`, or even have no properties at all. Optional does not mean nullable: a property can be left out, but with `strictNullChecks` enabled it cannot be set to `null` unless its original type allows it.

Visit the following resources to learn more:

- [@official@Partial\<Type\>](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)