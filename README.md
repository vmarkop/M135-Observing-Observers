# Observing Observers — live demos

Requires Node.js 20+ and npm. No build step.

```sh
npm install
npm run under-hood
npm run polling
npm run observer
npm run rxjs
```

Only RxJS needs npm install; the other scripts run directly with Node.

| Slide | Command | Source |
|---|---|---|
| 4–5 | `npm run under-hood` | observable.js, under-hood.js |
| 6 | `npm run polling` | polling.js |
| 6 | `npm run observer` | observer.js |
| 6 | `npm run rxjs` | rxjs.js |
| 7–8 | `npm run polling -- --warning` | polling.js |
| 7–8 | `npm run observer -- --warning` | observer.js |
| 7–8 | `npm run rxjs -- --warning` | rxjs.js |
| 9 | `npm run shared` | shared-polling.js |
| 10 | `npm run compare` | compare.js |
| Bonus | `npm run stateful` | stateful.js |

All three approaches use the same changed readings: 28, 36, 37, 38, 39, 29. With --warning, expect warnings at 38 and 39. The polling demo uses real timers; the notification demos emit synchronously. These are demonstrations, not timing benchmarks. The RxJS window checks its length because bufferCount can flush partial windows on completion. The shared-polling API is simulated (15 versus 5 requests). The comparison runs for one minute with real timers. Expect about 600 polling checks, zero Observer checks, and 30 callback deliveries in each approach under normal scheduling. The exact polling count varies with timer scheduling. The minimal Observable does not isolate callback errors or handle all reentrancy cases.
