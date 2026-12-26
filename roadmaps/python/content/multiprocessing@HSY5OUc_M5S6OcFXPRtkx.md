# Multiprocessing

The `multiprocessing` module runs work in separate processes, each with its own Python interpreter. This lets CPU-intensive tasks run on multiple cores even when the GIL is enabled. Processes can exchange results through queues or pipes. Starting processes and transferring data take time, so dividing a small job into many tasks can cost more than it saves.

Visit the following resources to learn more:

- [@official@Python Documentation](https://docs.python.org/3/library/multiprocessing.html)
- [@article@Python Multithreading: The Most Practical Intro](https://roadmap.sh/python/multithreading)
- [@article@Multiprocessing in Python with Example](https://www.digitalocean.com/community/tutorials/python-multiprocessing-example)
- [@article@Multiprocessing in Python](https://realpython.com/python-multiprocessing/)