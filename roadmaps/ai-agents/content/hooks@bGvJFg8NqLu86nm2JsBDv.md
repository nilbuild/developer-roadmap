# Hooks

Hooks are your own code that the harness runs at fixed points in the agent loop, such as before a tool call, after a file edit or when the agent tries to finish. They are used to block risky commands, run formatters and tests, add context, or keep the agent going. Unlike prompt instructions, hooks run every time, so they are a reliable way to enforce rules.