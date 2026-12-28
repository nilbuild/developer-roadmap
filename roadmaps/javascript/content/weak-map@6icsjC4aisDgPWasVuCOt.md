# Weak Map
 
A `WeakMap` associates values with keys without keeping the keys alive. A key can be an object or a non-registered symbol such as `Symbol("id")`. A registered symbol from `Symbol.for("id")` cannot be a key. The value can be of any type. For example, a `WeakMap` can store metadata for a DOM element without preventing the element from being garbage collected.

Visit the following resources to learn more:

- [@article@WeakMap](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap)
- [@article@WeakMap and WeakSet](https://javascript.info/weakmap-weakset)