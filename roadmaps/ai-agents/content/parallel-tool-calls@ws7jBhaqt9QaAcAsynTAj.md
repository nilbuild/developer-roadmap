# Parallel Tool Calls

Parallel tool calls let a model request several tool calls in a single turn when they do not depend on each other. The harness runs them at the same time and returns all the results together. This cuts the number of loop turns and makes the agent faster, for example when reading several files or querying several APIs at once.