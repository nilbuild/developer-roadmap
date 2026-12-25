# Event Loop

The event loop is what lets JavaScript handle asynchronous work on a single thread. It runs one task (a script, a timer callback, a user event) to the end, then runs every queued microtask (such as promise callbacks) before it picks the next task. Browsers and Node.js both work this way, and in Node.js it is what makes non-blocking I/O possible.

Visit the following resources to learn more:

- [@article@The Node.Js Event Loop](https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick)
- [@article@JavaScript Visualized: Event Loop](https://dev.to/lydiahallie/javascript-visualized-event-loop-3dif)
- [@article@JavaScript Event Loop Visualizer: Predict Output Order](https://frontendatlas.com/javascript/trivia/js-event-loop)
- [@video@What the heck is the event loop anyway?](https://www.youtube.com/watch?v=8aGhZQkoFbQ)
- [@video@In the loop: JS conf 2018](https://www.youtube.com/watch?v=cCOL7MC4Pl0)