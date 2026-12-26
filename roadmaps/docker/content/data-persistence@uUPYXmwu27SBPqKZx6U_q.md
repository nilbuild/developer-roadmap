# Data Persistence in Docker

Files written to a container's writable layer survive a stop and restart of that container. Removing the container deletes its writable layer. To keep data across replacements, mount storage at the path where your application writes its files. Choose a named volume for Docker-managed data or a bind mount to share files from a specific host path.

Visit the following resources to learn more:

- [@official@Data Persistence - Docker Documentation](https://docs.docker.com/get-started/docker-concepts/running-containers/persisting-container-data/)
- [@course@Docker Volumes vs Bind Mounts: How to Persist Container Data (Hands-on)](https://prepare.sh/tutorial/docker-volumes-vs-bind-mounts-how-to-persist-container-data)
