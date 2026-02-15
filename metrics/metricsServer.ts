import express from 'express';
import client from 'prom-client';

const app = express();
const register = new client.Registry();

export const totalTests = new client.Counter({
  name: 'playwright_test_total',
  help: 'Total tests',
  labelNames: ['status'],
});

register.registerMetric(totalTests);

app.get('/metrics', async (_req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

app.listen(3000, () => {
  console.log('Metrics server running on 3000');
});
