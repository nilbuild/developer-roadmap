# DAG / Graph Workflows

A DAG (directed acyclic graph) workflow defines steps as nodes and the flow between them as edges. Each node can be an LLM call, a tool or plain code, and edges can branch on conditions or run steps in parallel. Frameworks like LangGraph use graphs to build workflows and agents with clear, inspectable control flow.

Visit the following resources to learn more:

- [@official@LangGraph Graph API](https://docs.langchain.com/oss/python/langgraph/graph-api)
- [@official@DAGs - Apache Airflow](https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html)
