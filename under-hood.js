import { Observable } from './observable.js';

const source = new Observable();
let temperature = 25;
const dashboard = t => console.log(`Dashboard: ${t}°C`);
const logger = t => console.log(`Logger: ${t}°C`);

source.subscribe(dashboard);
const stop = source.subscribe(logger);

function setTemperature(t) {
  if (temperature === t) return;
  temperature = t;
  source.notify(t);
}

setTemperature(28);
stop();
setTemperature(32);
