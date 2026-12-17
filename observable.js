// Slide 4: minimal synchronous Observer implementation.
export class Observable {
  observers = new Set();

  subscribe(fn) {
    this.observers.add(fn);
    return () => this.observers.delete(fn);
  }

  notify(value) {
    for (const fn of this.observers) fn(value);
  }
}
