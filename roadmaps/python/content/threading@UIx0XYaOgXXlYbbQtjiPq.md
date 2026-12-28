# Threading

[Multithreading](https://roadmap.sh/python/multithreading) lets threads in one process share memory. While one thread waits for a network response, another can handle other work. In CPython with the GIL enabled, CPU-intensive loops written in Python compete for the lock. Native code that releases the GIL can run in parallel, and a free-threaded build with the GIL disabled can also execute Python code in parallel.

Visit the following resources to learn more:

- [@official@Python Threading Library](https://docs.python.org/3/library/threading.html)
- [@article@Python Multithreading: The Most Practical Intro](https://roadmap.sh/python/multithreading)
- [@article@Introduction to Threading in Python](https://realpython.com/intro-to-python-threading/)