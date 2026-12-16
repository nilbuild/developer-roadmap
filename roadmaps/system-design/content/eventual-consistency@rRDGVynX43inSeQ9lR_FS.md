# Eventual Consistency
 
Eventual consistency guarantees that, given enough time without new writes, all replicas of the data will converge to the same value. Reads immediately after a write might return stale data, but the system resolves this over time. DNS and systems like Cassandra rely on this model to stay highly available.

Visit the following resources to learn more:

- [@article@Consistency Patterns in Distributed Systems](https://cs.fyi/guide/consistency-patterns-week-strong-eventual/)
- [@article@Eventual Consistency](https://system-design.muthu.co/posts/distributed-systems/eventual-consistency/index.html)
- [@video@What is Eventual Consistency?](https://www.youtube.com/watch?v=rpqsSkTIdAw)