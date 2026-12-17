import { readings, dashboard, alert, warn, extended } from './readings.js';

let temperature = 25;
const read = () => temperature;
let prev = read();
let high = 0;
let checks = 0;

const timer = setInterval(() => {
  checks++;
  const t = read();
  if (t !== prev) {
    dashboard(t);
    if (t >= 30) alert(t);

    // Slide 7: modify the existing loop.
    if (extended) {
      high = t > 35 ? high + 1 : 0;
      if (high >= 3) warn();
    }

    prev = t;
  }
}, 100);

// Simulated producer changes more slowly than the polling interval.
for (const [i, t] of readings.entries()) {
  setTimeout(() => {
    temperature = t;
  }, 250 * (i + 1));
}

setTimeout(() => {
  clearInterval(timer);
  console.log(`Periodic checks: ${checks}`);
}, 250 * readings.length + 200);
