import { Observable } from './observable.js';
import { readings, dashboard, alert, warn, extended } from './readings.js';

const changes = new Observable();
changes.subscribe(dashboard);
changes.subscribe(t => {
  if (t >= 30) alert(t);
});

// Slide 7: add an independent subscriber.
if (extended) {
  let high = 0;
  changes.subscribe(t => {
    high = t > 35 ? high + 1 : 0;
    if (high >= 3) warn();
  });
}

let temperature = 25;
for (const t of readings) {
  if (t === temperature) continue;
  temperature = t;
  changes.notify(t);
}
