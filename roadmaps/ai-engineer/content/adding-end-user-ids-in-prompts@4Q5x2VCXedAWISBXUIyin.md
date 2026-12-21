# Adding end-user IDs in prompts

When your app calls an LLM API on behalf of many users, send a stable, opaque ID for each end user with every request, such as a UUID or a hash of your internal user ID, and never a name, email address or phone number. Providers can use it to detect abuse at the level of a single user, so if one user breaks the usage policy, action can target that user instead of your whole account. It is a request field, not part of the prompt text, and the name differs by provider: for example `safety_identifier` in OpenAI's API and `metadata.user_id` in Anthropic's Messages API.

Visit the following resources to learn more:

- [@official@Safety best practices - OpenAI](https://developers.openai.com/api/docs/guides/safety-best-practices)
- [@official@Incorporating a safety identifier - OpenAI Help Center](https://help.openai.com/en/articles/5428082-incorporating-a-safety-identifier)
- [@official@Messages API reference (metadata.user_id) - Anthropic](https://platform.claude.com/docs/en/api/messages)
- [@article@Safety Identifiers - Vercel AI Gateway](https://vercel.com/docs/ai-gateway/security-and-compliance/safety-identifiers)
