# Denormalization
 
Denormalization is the practice of adding redundant data to a database schema to reduce the number of joins needed for common queries. This trades some storage space and write complexity for faster reads, since related data can be fetched in a single query instead of several. It is a common technique when read performance matters more than storage efficiency.

Visit the following resources to learn more:

- [@article@Denormalization](https://en.wikipedia.org/wiki/Denormalization)
- [@article@Understanding Denormalization](https://mariadb.com/docs/general-resources/database-theory/database-normalization/understanding-denormalization)
- [@video@Denormalization: When to Break Normalization](https://www.youtube.com/watch?v=NPGEDDr5MUo)