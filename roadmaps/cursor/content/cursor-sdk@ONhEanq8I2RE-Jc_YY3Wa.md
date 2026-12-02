# Cursor SDK

Agent SDK (`@grok/agent-sdk`, formerly `@cursor/bdk`) lets you define, test, evaluate and deploy agents as code. An agent is a folder of Markdown and TypeScript that mixes deterministic code with model judgment, built on the harness that powers Bugbot, Security Review, Approval Bot and Rollouts. With Node 22.13 or newer you install it globally, scaffold a project with `agent-sdk init`, run it with `agent-sdk dev`, and host it with Grok Build or on your own infrastructure, managing deployed agents from the Deployed Agents dashboard. Choose it over Automations or Grok Bot when you want agent code your team can version, review and test. To run an agent from your own code instead, the TypeScript package `@cursor/sdk` and the Python package `cursor-sdk` create one with `Agent.create()`, stream its events, and run it locally or in a cloud VM, authenticating with `CURSOR_API_KEY`.

Visit the following resources to learn more:

- [@official@Agent SDK](https://docs.grok.com/build/agents-window/agent-sdk)
- [@official@Build your first PR reviewer agent](https://docs.grok.com/build/agents-window/agent-sdk/quickstart)
- [@official@Agent SDK CLI reference](https://docs.grok.com/build/agents-window/agent-sdk/reference/cli)
- [@official@Grok Build TypeScript SDK](https://docs.grok.com/build/agents-window/sdk/typescript)
- [@official@Grok Build Python SDK](https://docs.grok.com/build/agents-window/sdk/python)
- [@article@What the Cursor SDK is for](https://www.spotdev.co.uk/blog/cursor-sdk-internal-agents)
- [@video@I tested Cursor's Agents SDK, and it blew my mind](https://www.youtube.com/watch?v=5yojWE-DsWU)