import { performance } from 'node:perf_hooks';
import { setTimeout as wait } from 'node:timers/promises';
import { Observable } from './observable.js';

const durationMs = 60_000;
const pollIntervalMs = 100;
const changeIntervalMs = 6_000;
const consumerCount = 3;

const source = new Observable();
const polling = { checks: 0, changes: 0, callbacks: 0 };
const observer = { checks: 0, changes: 0, callbacks: 0 };

let state = 25;
let previous = state;
const pollingConsumers = [];

for (let i = 0; i < consumerCount; i++) {
  pollingConsumers.push(() => polling.callbacks++);
  source.subscribe(() => observer.callbacks++);
}

console.log('Comparing polling and Observer over 60 seconds...');
const started = performance.now();

const poller = setInterval(() => {
  polling.checks++;
  if (state === previous) return;

  previous = state;
  polling.changes++;
  for (const consume of pollingConsumers) consume(state);
}, pollIntervalMs);

// Schedule ten changes, starting just before the first poll.
const producer = [];
for (let delay = 50; delay < durationMs; delay += changeIntervalMs) {
  producer.push(wait(delay).then(() => {
    state++;
    observer.changes++;
    source.notify(state);
  }));
}

await wait(durationMs);
clearInterval(poller);
await Promise.all(producer);

console.log(`Elapsed: ${((performance.now() - started) / 1000).toFixed(2)} s`);
console.table({ polling, observer });

// Two changes occur between consecutive samples of the same state.
const transient = new Observable();
let notifications = 0;
transient.subscribe(() => notifications++);
const before = 25;
const peak = 30;
let transientState = peak;
transient.notify(transientState);
transientState = before;
transient.notify(transientState);

console.log(`Missed-update example: state ${before} → ${peak} → ${transientState} between two polls.`);
console.log(`Polling detects ${Number(transientState !== before)} changes; direct notifications deliver ${notifications} changes.`);
