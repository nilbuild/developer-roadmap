# Weak Set
 
A `WeakSet` is a collection of objects held with weak references. Unlike a regular Set, it only accepts objects and, since ES2023, symbols that were not created with `Symbol.for()`. Other primitives throw a `TypeError`. Entries are automatically removed when the object is garbage collected. WeakSet is used when tracking object references without preventing them from being garbage collected.

Visit the following resources to learn more:

- [@article@WeakSet](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet)
- [@article@WeakMap and WeakSet](https://javascript.info/weakmap-weakset)