# Output Limits

Output limits set the maximum number of tokens a model can generate in one response, using a parameter like max_tokens. They control cost and stop runaway answers. If the limit is too low, the response or tool call gets cut off, so the harness must detect a truncated stop reason and handle it.