# Geodes

Geodes is a cloud design pattern where a backend service is deployed to many geographic regions, and any region can handle any client request. All regions run active-active, so no single region is the primary. Users reach a nearby node, which lowers latency and keeps the service available if one region fails.

Visit the following resources to learn more:

- [@article@Geode pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/geodes)