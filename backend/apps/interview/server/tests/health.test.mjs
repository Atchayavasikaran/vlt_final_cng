import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'ci-test-jwt-secret-minimum-32-chars!!';

const { default: app } = await import('../src/app.js');

test('GET /api/health returns 200 and service status', async () => {
  const res = await request(app).get('/api/health');
  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
  assert.equal(res.body.message, 'InterviewX AI API is running');
  assert.ok(['local_resilient', 'supabase'].includes(res.body.database));
});

test('GET /api/activity acknowledges heartbeat', async () => {
  const res = await request(app).get('/api/activity');
  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
});

test('GET /api/candidates enforces authentication guard', async () => {
  const res = await request(app).get('/api/candidates');
  assert.equal(res.status, 401);
});

test('Unknown API endpoint returns 404 JSON error', async () => {
  const res = await request(app).get('/api/nonexistent-route-check');
  assert.equal(res.status, 404);
  assert.equal(res.body.success, false);
});
