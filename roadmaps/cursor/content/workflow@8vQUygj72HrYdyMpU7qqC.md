# /workflow

Workflows orchestrate a bounded set of subagents in the background: fan out the work, verify it and return one result. Write them as JavaScript modules in `.grok/workflows/<name>.js`, or in `~/.grok/workflows/<name>.js` for every project, and older `.rhai` workflows are converted automatically. `/create-workflow` authors one from a description, `/workflow <name>` launches it, and `/workflows` opens the live run dashboard.

Visit the following resources to learn more:

- [@official@Workflows](https://docs.grok.com/build/features/workflows)