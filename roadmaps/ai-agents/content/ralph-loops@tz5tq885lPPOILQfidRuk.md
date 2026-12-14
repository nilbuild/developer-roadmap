# Ralph Loops

A Ralph loop keeps an agent working on a long task by restarting it in a fresh context. When the agent tries to finish, a hook stops it and gives it the original task again, while progress is carried over through files and git. Each round starts with a clean context window, which avoids context rot. The technique was popularized by Geoffrey Huntley and is named after Ralph Wiggum from The Simpsons.

Visit the following resources to learn more:

- [@article@Entering the Mind of Ralph Wiggum - Steve Kinney](https://stevekinney.com/writing/the-ralph-loop)
- [@article@What Is the Ralph Loop?](https://medium.com/@tentenco/what-is-ralph-loop-a-new-era-of-autonomous-coding-96a4bb3e2ac8)
- [@video@Ralph Loops: Build Dumb AI Loops That Ship](https://www.youtube.com/watch?v=2TLXsxkz0zI)
