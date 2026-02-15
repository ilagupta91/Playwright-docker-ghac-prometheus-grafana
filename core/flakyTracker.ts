import fs from 'fs';

const FLAKY_DB = 'flaky-tests.json';

export function recordFailure(testName: string, type: string) {
  let data: any = {};

  if (fs.existsSync(FLAKY_DB)) {
    data = JSON.parse(fs.readFileSync(FLAKY_DB, 'utf-8'));
  }

  if (!data[testName]) {
    data[testName] = { count: 0, types: [] };
  }

  data[testName].count++;
  data[testName].types.push(type);

  fs.writeFileSync(FLAKY_DB, JSON.stringify(data, null, 2));
}

export function shouldQuarantine(testName: string): boolean {
  if (!fs.existsSync(FLAKY_DB)) return false;

  const data = JSON.parse(fs.readFileSync(FLAKY_DB, 'utf-8'));

  if (!data[testName]) return false;

  return data[testName].count >= 3;
}
