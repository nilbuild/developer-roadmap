# GIL

The global interpreter lock (GIL) protects access to Python objects in CPython. When enabled, it allows only one thread at a time to execute Python bytecode in a given interpreter. Threads can release the lock during blocking I/O. Starting with Python 3.13, CPython also offers a free-threaded build that can run with the GIL disabled.

Visit the following resources to learn more:

- [@official@Python support for free threading](https://docs.python.org/3/howto/free-threading-python.html)
- [@article@What is GIL?](https://realpython.com/python-gil/)
- [@article@Python Multithreading: The Most Practical Intro](https://roadmap.sh/python/multithreading)