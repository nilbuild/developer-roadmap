# Scheduled & Triggered Runs

Scheduled and triggered runs start an agent without anyone typing a prompt. A schedule runs it at set times, like a cron job, and a trigger runs it when an event happens, such as a new pull request, a failed CI build or a webhook. The agent runs in headless mode, works until it is done, and posts the result somewhere like a PR comment or a Slack message.