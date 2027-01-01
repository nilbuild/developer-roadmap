# Record

A record groups related values into a class. Java generates an accessor for each component, along with `equals()`, `hashCode()`, and `toString()` by default. Records are shallowly immutable. In `record Team(List<String> names) {}`, the field holding the list is final, but anyone with a reference to the same mutable list can still change its contents.

Visit the following resources to learn more:

- [@article@Java Records](https://jenkov.com/tutorials/java/record.html)
- [@video@Java Records](https://www.youtube.com/watch?v=xs7DiEIHW0U)