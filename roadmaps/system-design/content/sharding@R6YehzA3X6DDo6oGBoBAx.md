# Sharding
 
Sharding splits a database horizontally, so rows of one table are spread across several servers. A shard key, such as user ID, decides which server stores each row. Each shard holds only part of the data, so the system can grow past the limits of one machine.

Visit the following resources to learn more:

- [@article@Sharding pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding)