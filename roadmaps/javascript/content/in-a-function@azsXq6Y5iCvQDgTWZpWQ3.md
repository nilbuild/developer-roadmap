# this in a function

Consider a regular function declared as `function getThis() { return this; }`. Calling `getThis()` directly returns `undefined` if the function is defined in strict mode, as it is in a JavaScript module. In a non-strict script, the same declaration and call return the global object (`globalThis`).

Visit the following resources to learn more:

- [@article@MDN: this in a function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this#function_context)
