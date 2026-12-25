import assert from 'node:assert/strict';
import http from 'node:http';
import { Socket } from 'node:net';
import { after, before, describe, it } from 'node:test';
import { createApp } from '../src/app.js';
import { closePool, initializeDatabase } from '../src/db/pool.js';

let app;

function requestApp(method, url, body = null) {
  return new Promise((resolve, reject) => {
    const socket = new Socket();
    const req = new http.IncomingMessage(socket);
    req.method = method;
    req.url = url;
    req.headers = { host: 'localhost' };

    let payload = null;
    if (body !== null) {
      payload = JSON.stringify(body);
      req.headers['content-type'] = 'application/json';
      req.headers['content-length'] = String(Buffer.byteLength(payload));
    }

    const res = new http.ServerResponse(req);
    const chunks = [];

    res.write = (chunk) => {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      return true;
    };

    res.end = (chunk) => {
      if (chunk) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      }
      const raw = Buffer.concat(chunks).toString('utf8');
      let parsed = raw;
      try {
        parsed = raw ? JSON.parse(raw) : null;
      } catch {
        // leave raw text
      }
      resolve({ status: res.statusCode, body: parsed });
      return res;
    };

    res.on('error', reject);
    app(req, res);

    process.nextTick(() => {
      if (payload !== null) {
        req.push(payload);
      }
      req.push(null);
    });
  });
}

before(async () => {
  process.env.USE_IN_MEMORY_DB = 'true';
  await initializeDatabase();
  app = createApp();
});

after(async () => {
  await closePool();
});

describe('Portfolio API', () => {
  it('returns healthy status and connected PostgreSQL engine', async () => {
    const res = await requestApp('GET', '/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.status, 'ok');
    assert.equal(res.body.database.connected, true);
  });

  it('returns balanced 6-category skills, trace spans, and proof principles', async () => {
    const res = await requestApp('GET', '/api/portfolio');
    assert.equal(res.status, 200);
    assert.equal(res.body.profile.full_name, 'Suman Das');
    assert.equal(res.body.projects.length, 3);
    assert.equal(Object.keys(res.body.skillGroups).length, 6);
    assert.ok(Array.isArray(res.body.projects[0].interactive_demo.traceSpans));
    assert.equal(res.body.profile.principles.length, 4);
  });

  it('filters skills by category and query', async () => {
    const res = await requestApp('GET', '/api/skills?category=Frontend%20Systems&q=React');
    assert.equal(res.status, 200);
    assert.equal(res.body.skills.length, 1);
    assert.equal(res.body.skills[0].name, 'React');
  });

  it('increments project stars in PostgreSQL', async () => {
    const res = await requestApp('PATCH', '/api/projects/zero-trust-api-mesh/star');
    assert.equal(res.status, 200);
    assert.equal(res.body.project.slug, 'zero-trust-api-mesh');
    assert.equal(res.body.project.stars, 35);
  });

  it('validates and stores contact messages in PostgreSQL', async () => {
    const badRes = await requestApp('POST', '/api/contact', {
      name: 'A',
      email: 'bad',
      message: 'short'
    });
    assert.equal(badRes.status, 400);

    const okRes = await requestApp('POST', '/api/contact', {
      name: 'Jordan Lee',
      email: 'jordan@studio.dev',
      company: 'Studio Labs',
      inquiryType: 'Product Build',
      message: 'Looking to collaborate on a React + Node + PostgreSQL platform.'
    });
    assert.equal(okRes.status, 201);
    assert.equal(okRes.body.success, true);
    assert.equal(okRes.body.submission.name, 'Jordan Lee');
    assert.equal(okRes.body.totalInquiries, 1);
  });
});
