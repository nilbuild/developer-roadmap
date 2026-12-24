# Change detection

Change detection is the process through which Angular checks to see whether your application state has changed, and if any DOM needs to be updated. At a high level, Angular walks your components from top to bottom, looking for changes. Angular runs its change detection mechanism periodically so that changes to the data model are reflected in an application’s view. Change detection can be triggered either manually or through an asynchronous event. Since v22, `OnPush` is the default strategy: Angular skips a component until one of its inputs changes, an event is handled in it or its children, a signal its template reads changes, or it is marked for check. The other strategy, `Eager`, checks the component after any activity in the application.

Visit the following resources to learn more:

- [@official@Runtime Performance Optimization](https://angular.dev/best-practices/runtime-performance)
- [@official@ChangeDetectionStrategy](https://angular.dev/guide/components/advanced-configuration#changedetectionstrategy)
- [@official@Skipping Component Subtrees](https://angular.dev/best-practices/skipping-subtrees)
- [@article@Angular Change Detection Visualizer: Eager vs OnPush](https://frontendatlas.com/angular/trivia/angular-change-detection-strategies)
- [@video@4 Runtime Performance Optimizations ( Change detection )](https://www.youtube.com/watch?v=f8sA-i6gkGQ)