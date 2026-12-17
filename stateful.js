class Observable {
  #observers = new Set();
  #value;
  constructor(value) { this.#value = value; }
  subscribe(fn) {
    this.#observers.add(fn);
    return () => this.#observers.delete(fn);
  }
  get value() { return this.#value; }
  set value(newValue) {
    if (Object.is(this.#value, newValue)) return;
    this.#value = newValue;
    for (const fn of this.#observers) fn(newValue);
  }
}
const name = new Observable('Costas');
name.subscribe(newName => console.log('The new name is ' + newName));
name.value = 'Kostas';
name.value = 'Kostas'; // No duplicate notification.
