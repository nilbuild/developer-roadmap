# /rewind

`/rewind` (or `Esc Esc` while idle) lists a rewind point for each prompt, and selecting one truncates the conversation to that point and drops the later turns. Use it when the agent went in a wrong direction and you want to continue from an earlier point. Rewind leaves files on disk as they are, so changes made after that point stay until you revert them with git.

Visit the following resources to learn more:

- [@official@Sessions](https://docs.grok.com/build/features/sessions)