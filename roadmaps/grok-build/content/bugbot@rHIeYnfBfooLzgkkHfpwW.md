# Bugbot

Bugbot is an automated pull request reviewer that looks for bugs, security issues and quality problems and leaves comments with fix suggestions. It runs on each PR update, or when you comment `cursor review` or `bugbot run`. Autofix can start a Cloud Agent to fix the findings, and you can add project guidance in `.cursor/BUGBOT.md`. To teach it a new rule, comment `@build remember` followed by the fact.

Visit the following resources to learn more:

- [@official@Bugbot](https://docs.grok.com/build/agents-window/bugbot)
- [@article@Cursor Bugbot Review Guide](https://www.learncursor.dev/guides/cursor-bugbot-review)
- [@video@AI Code Reviews in Cursor (BugBot Tutorial)](https://www.youtube.com/watch?v=4Jw5yJgj3pQ)