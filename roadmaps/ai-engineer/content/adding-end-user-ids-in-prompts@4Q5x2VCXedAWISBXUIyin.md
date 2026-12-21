# Adding end-user IDs in prompts

Sending a stable end-user ID with your requests, which OpenAI calls a safety identifier and passes in the `safety_identifier` parameter, helps OpenAI detect abuse. If a request is flagged, the identifier lets your team trace it to a single user, and OpenAI can limit action to that user instead of your whole application.

Visit the following resources to learn more:

- [@official@Safety best practices - OpenAI](https://developers.openai.com/api/docs/guides/safety-best-practices)