# Sticky Positioning

Sticky positioning in CSS is a hybrid of relative and fixed positioning. An element with `position: sticky;` is initially positioned relatively, but when the user scrolls to a point where the element would normally scroll off-screen, it becomes fixed, sticking to the specified offset (e.g., `top: 0;`) until the containing block's boundary is reached. Two common reasons it does not work: no offset such as `top` is set, or a parent has `overflow: hidden`, which makes the element stick to that parent instead of the page.

Visit the following resources to learn more:

- [@article@CSS Position Sticky - How It Really Works!](https://elad.medium.com/css-position-sticky-how-it-really-works-54cd01dc2d46)
- [@article@CSS Sticky Not Working? 5 Causes and Fixes](https://frontendatlas.com/css/trivia/css-position-sticky-not-working)
- [@video@A couple of cool things you can do with CSS position sticky](https://www.youtube.com/watch?v=8TyoihVGErI)
- [@video@CSS position deep dive](https://www.youtube.com/watch?v=fF_NVrd1s14)