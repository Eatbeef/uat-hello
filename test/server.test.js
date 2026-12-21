import { createServer } from '../src/server.js';
import { test, describe, it } from 'node:test';
import assert from 'node:assert';

describe('Server', () => {
  it('returns 200, text/html, Cache-Control no-store, and contains Date and Uptime labels', async () => {
    const server = createServer();
    server.listen(0, '127.0.0.1', async () => {
      const { port } = server.address();
      const url = `http://127.0.0.1:${port}/`;
      
      const response = await fetch(url);
      assert.strictEqual(response.status, 200);
      assert.strictEqual(response.headers.get('content-type'), 'text/html; charset=utf-8');
      assert.strictEqual(response.headers.get('cache-control'), 'no-store');
      
      const body = await response.text();
      assert.ok(body.includes('Date'));
      assert.ok(body.includes('Uptime'));
      
      assert.strictEqual(response.headers.has('x-powered-by'), false);
      server.close();
    });
  });

  it('shows formatted uptime for 274320 seconds', async () => {
    const server = createServer({
      readUptime: () => 274320
    });
    server.listen(0, '127.0.0.1', async () => {
      const { port } = server.address();
      const response = await fetch(`http://127.0.0.1:${port}/`);
      const body = await response.text();
      
      assert.ok(body.includes('3 days, 4 hours, 12 minutes'));
      server.close();
    });
  });

  it('handles uptime errors gracefully', async () => {
    const server = createServer({
      readUptime: () => { throw new Error('boom'); }
    });
    server.listen(0, '127.0.0.1', async () => {
      const { port } = server.address();
      const response = await fetch(`http://127.0.0.1:${port}/`);
      const body = await response.text();
      
      assert.strictEqual(response.status, 200);
      assert.ok(body.includes('Uptime unavailable'));
      assert.ok(!body.includes('boom'));
      assert.ok(!body.includes('Error'));
      server.close();
    });
  });

  it('proves no caching by calling readUptime fresh', async () => {
    let callCount = 0;
    const uptimes = [100, 220];
    const server = createServer({
      readUptime: () => uptimes[callCount++]
    });
    
    server.listen(0, '127.0.0.1', async () => {
      const { port } = server.address();
      
      const res1 = await fetch(`http://127.0.0.1:${port}/`);
      const body1 = await res1.text();
      assert.ok(body1.includes('1 minute'));

      const res2 = await fetch(`http://127.0.0.1:${port}/`);
      const body2 = await res2.text();
      assert.ok(body2.includes('3 minutes'));

      server.close();
    });
  });

  it('returns 405 for POST /', async () => {
    const server = createServer();
    server.listen(0, '127.0.0.1', async () => {
      const { port } = server.address();
      const response = await fetch(`http://127.0.0.1:${port}/`, { method: 'POST' });
      assert.strictEqual(response.status, 405);
      const body = await response.text();
      assert.strictEqual(body, 'Method not allowed');
      server.close();
    });
  });

  it('returns 404 for GET /x', async () => {
    const server = createServer();
    server.listen(0, '127.0.0.1', async () => {
      const { port } = server.address();
      const response = await fetch(`http://127.0.0.1:${port}/x`);
      assert.strictEqual(response.status, 404);
      const body = await response.text();
      assert.strictEqual(body, 'Not found');
      server.close();
    });
  });
});
