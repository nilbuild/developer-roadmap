# CHECK

A `CHECK` constraint in SQL is used to enforce data integrity by specifying a condition that is checked for each row in a table. A row is rejected if the condition is false, but accepted if it is true or `NULL`, so a column that always needs a value also needs a `NOT NULL` constraint. It allows you to define custom rules or restrictions on the values that can be inserted or updated in one or more columns. `CHECK` constraints help maintain data quality by preventing invalid or inconsistent data from being added to the database, ensuring that only data meeting specified criteria is accepted.

Visit the following resources to learn more:

- [@video@CHECK Constraint](https://www.youtube.com/watch?v=EeG2boJCXbc)