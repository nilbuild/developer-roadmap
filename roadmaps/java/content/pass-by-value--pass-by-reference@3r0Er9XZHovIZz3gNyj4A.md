# Pass by Value / Pass by Reference

Java passes every argument by value. For an `int`, the method gets a copy of the number. For an object, it gets a copy of the reference. If a parameter named `names` refers to a mutable list, `names.add("Ada")` changes the list the caller sees. Assigning `names = new ArrayList<>()` only changes the method's local parameter. With pass by reference, that assignment would also change the caller's variable.

Visit the following resources to learn more:

- [@article@Java is Pass-by-Value, Not Pass-by-Reference](https://www.baeldung.com/java-pass-by-value-or-pass-by-reference)
- [@article@Is Java "pass-by-reference" or "pass-by-value"?](https://stackoverflow.com/questions/40480/is-java-pass-by-reference-or-pass-by-value)