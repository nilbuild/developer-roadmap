# BTreeMap

`BTreeMap<K, V>` stores key-value pairs in a B-tree, whose nodes can hold more than one key. Keys must implement the `Ord` trait and are kept in sorted order. Provides O(log n) operations for insertion, removal, and lookup. Ideal when you need ordered iteration and range queries.

Visit the following resources to learn more:

- [@official@BTreeMap](https://doc.rust-lang.org/std/collections/struct.BTreeMap.html)
