# Ephemeral FS

When you create a container, Docker adds a writable layer on top of the image. Changes to files outside mounted storage go into this layer. Stopping the container keeps the layer, so starting the same container restores access to those files. Removing the container discards the layer. A new container created from the same image starts with a fresh writable layer.

Visit the following resources to learn more:

- [@official@Data Persistence - Docker Documentation](https://docs.docker.com/get-started/docker-concepts/running-containers/persisting-container-data/)
- [@video@Docker Concepts - Persisting container data](https://www.youtube.com/watch?v=10_2BjqB_Ls)
