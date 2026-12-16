# -p/--single

`-p` (long form `--single <prompt>`) runs `grok` non-interactively: it sends one prompt, prints the response and exits. Use it in scripts and CI, together with `--output-format` for machine-readable results and `--always-approve` so tool calls do not wait for you. In automated environments, add `--no-auto-update` to skip background update checks.

Visit the following resources to learn more:

- [@official@Headless & scripting](https://docs.grok.com/build/cli/headless-scripting)