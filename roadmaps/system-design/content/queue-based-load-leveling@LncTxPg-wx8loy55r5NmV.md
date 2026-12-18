# Queue-Based Load Leveling

Queue-Based Load Leveling places a queue between a task and the service it calls. The queue holds requests during heavy load, and the service processes them at a steady rate. This prevents service failures and task timeouts caused by sudden peaks in demand.

Visit the following resources to learn more:

- [@article@Queue-Based Load Leveling pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling)
- [@article@Queues as Buffers (Interactive Lesson)](https://learnsystem.design/learn/queues-and-streams/queues-as-buffers/)
- [@video@Queue: Load Leveling Pattern](https://www.youtube.com/watch?v=7HaVUzmIocc)