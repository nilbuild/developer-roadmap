# Orchestrator & Workers

In the orchestrator and workers pattern, a lead agent breaks a task into parts, sends each part to a worker agent, and combines their results. The orchestrator decides how to split the work at runtime, so it can handle tasks whose shape is not known in advance. Workers that are started for one focused job and return a short result are often called subagents.