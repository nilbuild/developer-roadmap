# for...in loop
 
The `for...in` loop iterates over the enumerable properties of an object, including inherited ones. It is mainly used for iterating over object keys. It is not recommended for arrays because it iterates over all enumerable properties, not just numeric indexes, and returns each index as a string. The order is defined since ES2020: integer keys come first in ascending order, then the other keys in the order they were added.

Visit the following resources to learn more:

- [@article@for...in statement - MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in)
- [@article@The for..in loop with examples](https://javascript.info/object#forin)