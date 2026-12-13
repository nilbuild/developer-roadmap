# DAG / Graph Workflows

A DAG (directed acyclic graph) workflow defines steps as nodes and the flow between them as edges. Each node can be an LLM call, a tool or plain code, and edges can branch on conditions or run steps in parallel. Frameworks like LangGraph use graphs to build workflows and agents with clear, inspectable control flow.
