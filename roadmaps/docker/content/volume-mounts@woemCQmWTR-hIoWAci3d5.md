# Volume Mounts

A volume mount attaches Docker-managed storage to a directory in a container. For example, `--mount type=volume,source=app-data,target=/data` stores files written to `/data` in the named volume `app-data`. Docker creates the volume if it doesn't exist. Mount the same volume in a replacement container to reuse the files.

Visit the following resources to learn more:

- [@official@Docker Volumes](https://docs.docker.com/engine/storage/volumes/)
- [@official@Docker Volume Flags](https://docs.docker.com/engine/storage/volumes/#syntax)
- [@video@Docker Volumes explained in 6 minutes](https://www.youtube.com/watch?v=p2PH_YPCsis)
