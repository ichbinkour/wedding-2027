const assert = require('node:assert/strict');
const { once } = require('node:events');
const { after, test } = require('node:test');
const { createApiServer } = require('./index');

async function startTestServer(collection) {
  const server = createApiServer(collection);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  after(() => new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  }));
  return `http://127.0.0.1:${server.address().port}`;
}

test('stores a valid song and returns its database id', async () => {
  let insertedSong;
  const baseUrl = await startTestServer({
    async insertOne(song) {
      insertedSong = song;
      return { insertedId: { toString: () => 'saved-song-id' } };
    },
  });

  const response = await fetch(`${baseUrl}/api/song-requests`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: ' Our song ', artist: ' The band ', submittedBy: ' Alex ' }),
  });
  const result = await response.json();

  assert.equal(response.status, 201);
  assert.equal(insertedSong.title, 'Our song');
  assert.equal(insertedSong.artist, 'The band');
  assert.equal(insertedSong.submittedBy, 'Alex');
  assert.equal(result.song.id, 'saved-song-id');
  assert.equal(result.song.likes, 0);
});

test('allows the local frontend origin through CORS preflight', async () => {
  const baseUrl = await startTestServer({ insertOne: async () => ({}) });
  const response = await fetch(`${baseUrl}/api/song-requests`, {
    method: 'OPTIONS',
    headers: {
      Origin: 'http://localhost:3001',
      'Access-Control-Request-Method': 'POST',
      'Access-Control-Request-Headers': 'content-type',
    },
  });

  assert.equal(response.status, 204);
  assert.equal(response.headers.get('access-control-allow-origin'), 'http://localhost:3001');
  assert.equal(response.headers.get('access-control-allow-methods'), 'POST, OPTIONS');
  assert.equal(response.headers.get('access-control-allow-headers'), 'Content-Type');
});

test('rejects CORS requests from unconfigured origins', async () => {
  const baseUrl = await startTestServer({ insertOne: async () => ({}) });
  const response = await fetch(`${baseUrl}/api/song-requests`, {
    method: 'OPTIONS',
    headers: {
      Origin: 'https://untrusted.example',
      'Access-Control-Request-Method': 'POST',
    },
  });

  assert.equal(response.status, 403);
  assert.equal(response.headers.get('access-control-allow-origin'), null);
});

test('rejects invalid song details without writing to the database', async () => {
  let insertCalled = false;
  const baseUrl = await startTestServer({
    async insertOne() {
      insertCalled = true;
    },
  });

  const response = await fetch(`${baseUrl}/api/songs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: '', artist: 'The band' }),
  });

  assert.equal(response.status, 400);
  assert.equal(insertCalled, false);
});

test('rejects a JSON null body as invalid input', async () => {
  const baseUrl = await startTestServer({
    async insertOne() {
      assert.fail('Invalid input must not be written');
    },
  });

  const response = await fetch(`${baseUrl}/api/songs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: 'null',
  });

  assert.equal(response.status, 400);
});
