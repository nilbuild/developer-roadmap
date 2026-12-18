# --output-format

`--output-format` chooses how a headless run formats its result: `plain`, `json` or a newline-delimited event stream. The Grok Build docs call the stream format `streaming-json`, and the 2.0.6 release notes write it `stream-json`. `plain` is human-readable text and `json` is one JSON object at the end. Use it with `-p`, for example `grok -p "List TODO comments" --output-format json`.

Visit the following resources to learn more:

- [@official@Output formats](https://docs.grok.com/build/cli/headless-scripting#output-formats)