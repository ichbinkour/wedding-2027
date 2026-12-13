const { createServer } = require('node:http');
const { MongoClient } = require('mongodb');

const MAX_BODY_BYTES = 16 * 1024;
const DEFAULT_DATABASE_NAME = 'wedding2027';
const SONGS_COLLECTION_NAME = 'songs';
const SONGS_API_PATHS = new Set(['/api/songs', '/api/song-requests']);
const DEFAULT_CORS_ORIGINS = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:3001',
  'http://127.0.0.1:3001',
];
const configuredOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
const allowedOrigins = new Set([...DEFAULT_CORS_ORIGINS, ...configuredOrigins]);

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(data));
}

async function readJsonBody(request) {
  const chunks = [];
  let size = 0;

  for await (const chunk of request) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) {
      const error = new Error('Request body too large');
      error.statusCode = 413;
      throw error;
    }
    chunks.push(chunk);
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    const error = new Error('Invalid JSON');
    error.statusCode = 400;
    throw error;
  }
}

function createApiServer(songs) {
  return createServer(async (request, response) => {
    const origin = request.headers.origin;
    if (origin) {
      if (!allowedOrigins.has(origin)) {
        sendJson(response, 403, { error: 'Origin not allowed' });
        return;
      }

      response.setHeader('Access-Control-Allow-Origin', origin);
      response.setHeader('Vary', 'Origin');
    }

    response.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS, GET');
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (request.method === 'OPTIONS') {
      response.writeHead(204);
      response.end();
      return;
    }

    if (!SONGS_API_PATHS.has(request.url)) {
      sendJson(response, 404, { error: 'Not found' });
      return;
    }

    if (request.method === 'GET') {
      // Handle GET request for fetching songs
      return;
    }

    if (!request.headers['content-type']?.includes('application/json')) {
      sendJson(response, 415, { error: 'Content-Type must be application/json' });
      return;
    }

    try {
      const body = await readJsonBody(request);
      if (!body || typeof body !== 'object' || Array.isArray(body)) {
        sendJson(response, 400, { error: 'Invalid song details' });
        return;
      }

      const title = typeof body.title === 'string' ? body.title.trim() : '';
      const artist = typeof body.artist === 'string' ? body.artist.trim() : '';
      const submittedBy = typeof body.submittedBy === 'string' ? body.submittedBy.trim() : '';

      if (!title || !artist || title.length > 150 || artist.length > 150 || submittedBy.length > 100) {
        sendJson(response, 400, { error: 'Invalid song details' });
        return;
      }

      const song = {
        title,
        artist,
        submittedBy,
        likes: 0,
        dislikes: 0,
        createdAt: new Date(),
      };
      const result = await songs.insertOne(song);

      sendJson(response, 201, {
        song: { ...song, id: result.insertedId.toString() },
      });
    } catch (error) {
      if (error.statusCode) {
        sendJson(response, error.statusCode, { error: error.message });
        return;
      }

      console.error('Unable to save song suggestion:', error);
      sendJson(response, 500, { error: 'Unable to save song suggestion' });
    }
  });
}

async function startServer() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is required. Add it to the server environment.');
  }

  const client = new MongoClient(uri);
  await client.connect();

  const database = client.db(process.env.MONGODB_DB || DEFAULT_DATABASE_NAME);
  const server = createApiServer(database.collection(SONGS_COLLECTION_NAME));
  const port = Number(process.env.PORT || process.env.API_PORT || 3000);

  server.listen(port, () => {
    console.log(`Song API listening on port ${port}`);
  });

  const close = () => {
    server.close(async () => {
      await client.close();
    });
  };
  process.once('SIGINT', close);
  process.once('SIGTERM', close);
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error('Unable to start song API:', error);
    process.exitCode = 1;
  });
}

module.exports = { createApiServer, startServer };
