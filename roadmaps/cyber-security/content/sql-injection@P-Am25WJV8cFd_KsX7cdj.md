# What is SQL Injection?

**SQL Injection** is a web application vulnerability that lets an attacker interfere with the queries an application makes to its database. It happens when user input is placed into a SQL query without proper sanitization or parameterization, so the input is executed as part of the query instead of being treated as data. Attackers can use it to bypass authentication and to read, modify or delete data they should not have access to, and in some configurations to execute commands on the database server. Common variants include union-based and error-based injection, which return data directly in the application's responses, and blind injection, where the attacker infers data from the application's behaviour or response timing. The primary defense is parameterized queries (prepared statements), which keep code and data separate; input validation allowlists and least-privilege database accounts reduce the impact further.

Visit the following resources to learn more:

- [@article@PortSwigger - SQL Injection](https://portswigger.net/web-security/sql-injection)
- [@article@SQL Injection - OWASP](https://owasp.org/www-community/attacks/SQL_Injection)
- [@article@SQL Injection Prevention Cheat Sheet - OWASP](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)
- [@video@SQL Injections are scary](https://www.youtube.com/watch?v=2OPVViV-GQk)
