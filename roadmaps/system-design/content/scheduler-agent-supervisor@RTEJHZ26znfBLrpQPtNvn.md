# Scheduling Agent Supervisor

Scheduler agent supervisor is a pattern that coordinates a set of distributed actions as one operation. If an action fails, the system retries it or undoes the finished work, so the whole operation succeeds or fails together. This helps a system recover from transient errors, long faults, and process failures.

Visit the following resources to learn more:

- [@article@Scheduler Agent Supervisor pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/scheduler-agent-supervisor)