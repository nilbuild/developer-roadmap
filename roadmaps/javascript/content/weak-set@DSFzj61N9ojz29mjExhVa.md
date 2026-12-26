# Weak Set
 
A `WeakSet` tracks objects and non-registered symbols without keeping them alive. Each value can appear only once. For example, while traversing a graph, you can call `seen.add(node)` to mark an object as visited and `seen.has(node)` to check it later. A symbol created with `Symbol()` is also valid, but a registered symbol from `Symbol.for()` is not.

Visit the following resources to learn more:

- [@article@WeakSet](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet)
- [@article@WeakMap and WeakSet](https://javascript.info/weakmap-weakset)