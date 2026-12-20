import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
process.env.EMAIL_ENABLED = 'false';
const { createApp } = await import('../backend/src/app');
test('API : santé, validation, antispam, origines, état 503 honnête, limite et en-têtes', async () => {
  const server = createApp().listen(0, '127.0.0.1');
  await new Promise<void>((resolve) => server.once('listening', resolve));
  const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api`;
  const input = {
    name: 'Essai Fictif',
    email: 'essai@example.test',
    subject: 'Question de test',
    message: 'Une demande fictive sans envoi.',
    privacy: true,
    website: '',
    startedAt: Date.now() - 4000,
  };
  const post = (path: string, body: unknown, origin?: string) =>
    fetch(url + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(origin ? { Origin: origin } : {}) },
      body: JSON.stringify(body),
    });
  try {
    const health = await fetch(url + '/health');
    assert.equal(health.status, 200);
    assert.equal((await health.json()).contactConfigured, false);
    assert.equal(health.headers.get('x-robots-tag'), 'noindex, nofollow');
    assert.ok(health.headers.get('content-security-policy'));
    assert.equal(health.headers.get('x-powered-by'), null);
    assert.equal((await post('/contact', input, 'https://evil.test')).status, 403);
    assert.equal(
      (
        await fetch(url + '/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: '{',
        })
      ).status,
      400,
    );
    assert.equal((await post('/contact', { ...input, email: 'incorrect' })).status, 400);
    assert.equal((await post('/contact', { ...input, website: 'spam.test' })).status, 400);
    assert.equal((await post('/contact', { ...input, startedAt: Date.now() })).status, 400);
    const contact = await post('/contact', input);
    assert.equal(contact.status, 503);
    assert.equal((await contact.json()).code, 'SERVICE_NOT_CONFIGURED');
    assert.equal((await post('/join', input)).status, 503);
    assert.equal((await post('/contact', input)).status, 429);
    assert.equal((await fetch(url + '/inconnue')).status, 404);
  } finally {
    await new Promise<void>((resolve, reject) => server.close((e) => (e ? reject(e) : resolve())));
  }
});
