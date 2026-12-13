# Memory & Context

The harness decides what the model sees on each turn: the conversation so far, retrieved documents, memories from earlier sessions and instruction files. Because the context window is limited, it also compacts, trims and loads information only when needed.