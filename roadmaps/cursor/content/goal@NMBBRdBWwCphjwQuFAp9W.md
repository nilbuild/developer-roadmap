# /goal

`/goal <objective>` gives Grok an objective and lets it work toward it across many rounds without you prompting each step. After every round it decides whether to keep going, stop for your input or treat the goal as done, and a panel of reviewer subagents checks the work before it is marked complete. Say what done looks like, for example a passing test suite. Add `--budget <tokens>` to cap spend, and use `/goal status`, `pause`, `resume` and `clear` to manage it.

Visit the following resources to learn more:

- [@official@Goals](https://docs.grok.com/build/modes-and-commands#goals)