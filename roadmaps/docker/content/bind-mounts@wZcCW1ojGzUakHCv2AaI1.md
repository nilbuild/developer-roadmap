# Bind Mounts

A bind mount makes a file or directory from the Docker host available inside a container. For example, `--mount type=bind,source=./src,target=/app/src` lets an application see edits to your local source files. The source can be a relative or absolute path. The target must be an absolute path inside the container.

Visit the following resources to learn more:

- [@official@Docker Bind Mounts](https://docs.docker.com/engine/storage/bind-mounts/)
