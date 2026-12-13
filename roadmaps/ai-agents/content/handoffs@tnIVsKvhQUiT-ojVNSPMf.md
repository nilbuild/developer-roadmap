# Handoffs

A handoff passes control of a conversation from one agent to another. A triage agent might hand a refund request to a refunds agent, which then talks to the user directly. The main design question is what to pass along: the full conversation, a summary or only certain fields. The OpenAI Agents SDK is built around this pattern.