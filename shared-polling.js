import { Observable } from './observable.js';

// Simulated external API; each call counts as one request.
const samples = [25, 28, 28, 32, 32];
const consumers = ['Dashboard', 'Alerts', 'Logger'];

for (const shared of [false, true]) {
  let requests = 0;
  const read = t => {
    requests++;
    return t;
  };

  const source = new Observable();
  const previous = new Map();
  let last = 25;
  for (const name of consumers) {
    previous.set(name, 25);
    source.subscribe(t => console.log(`${name}: ${t}`));
  }
  console.log(shared ? '\nShared polling' : '\nIndependent polling');
  for (const sample of samples) {
    if (shared) {
      const t = read(sample);
      if (t !== last) {
        last = t;
        source.notify(t);
      }
    } else {
      for (const name of consumers) {
        const t = read(sample);
        if (t !== previous.get(name)) {
          previous.set(name, t);
          console.log(`${name}: ${t}`);
        }
      }
    }
  }
  console.log(`API requests: ${requests}`);
}
