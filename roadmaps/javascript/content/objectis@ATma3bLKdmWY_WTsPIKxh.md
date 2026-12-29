# Object.is
 
`Object.is()` and `===` differ only for `NaN` and signed zero. `Object.is(NaN, NaN)` returns `true`, but `NaN === NaN` returns `false`. `Object.is(+0, -0)` returns `false`, but `+0 === -0` returns `true`. Both compare objects by reference, so `Object.is({}, {})` returns `false`.

Visit the following resources to learn more:

- [@article@Object.is() - MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/is)