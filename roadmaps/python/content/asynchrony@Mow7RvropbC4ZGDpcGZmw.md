# Asynchrony

With `asyncio`, the event loop can run another task when a coroutine suspends at an `await`. Calling a blocking function inside `async def` still blocks the event loop. For example, if `path` is a `pathlib.Path`, use `text = await asyncio.to_thread(path.read_text, encoding="utf-8")` to read a file in a worker thread while the loop handles other tasks.

Visit the following resources to learn more:

- [@official@Python AsyncIO library](https://docs.python.org/3/library/asyncio.html)
- [@article@Async IO in Python: A Complete Walkthrough](https://realpython.com/async-io-python/)