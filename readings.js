export const readings = [28, 36, 37, 38, 39, 29];
export const dashboard = t => console.log(`Dashboard: ${t}°C`);
export const alert = t => console.log(`Alert: ${t}°C`);
export const warn = () => console.log('WARNING: three consecutive high changes');
export const extended = process.argv.includes('--warning');
