# using it alone
 
When `this` is used outside any function in a classic script, it refers to the global object. In a browser, that is `window`. At the top level of an ES module, `this` is `undefined`, and at the top level of a CommonJS module in Node.js, it refers to `module.exports`. This usage is rarely needed in application code.