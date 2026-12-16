# Scheduling Agent Supervisor

Scheduling Agent Supervisor is a pattern that coordinates a set of distributed actions as one operation. A scheduler runs the steps, an agent performs them, and a supervisor watches for failures. If a step fails, the system retries it or undoes the work, so the whole operation succeeds or fails together.

Visit the following resources to learn more:

- [@article@Scheduler Agent Supervisor pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/scheduler-agent-supervisor)