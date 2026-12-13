# MCP Tasks

MCP Tasks is an extension for long-running tool calls. Instead of keeping a connection open, the server starts the job, returns a task ID, and the client checks its status or result later. It is used for operations that take minutes or hours, such as large data exports or builds.