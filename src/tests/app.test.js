const request = require('supertest');
const makeApp = require('../src/app');

test('/health returns 200 when database works', async () => {
  const pool = { query: async () => ({ rows: [] }) };
  const res = await request(makeApp(pool)).get('/health');
  expect(res.status).toBe(200);
});

test('/health returns 503 when database is down', async () => {
  const pool = { query: async () => { throw new Error('down'); } };
  const res = await request(makeApp(pool)).get('/health');
  expect(res.status).toBe(503);
});
