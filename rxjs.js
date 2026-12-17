import { Subject, filter, bufferCount } from 'rxjs';
import { readings, dashboard, alert, warn, extended } from './readings.js';

const changes$ = new Subject();
changes$.subscribe(dashboard);
changes$
  .pipe(filter(t => t >= 30))
  .subscribe(alert);

// Slide 7: add a declarative pipeline.
if (extended) {
  changes$.pipe(
    bufferCount(3, 1),
    filter(xs =>
      xs.length === 3 &&
      xs.every(t => t > 35)
    )
  ).subscribe(() => warn());
}

let temperature = 25;
for (const t of readings) {
  if (t === temperature) continue;
  temperature = t;
  changes$.next(t);
}
changes$.complete();
