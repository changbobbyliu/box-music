import express from 'express';
import { env } from '~bff/configs/constants';
import { db } from '~bff/db';
import { listFeatureFlags } from '~bff/modules/feature-flags/feature-flags.controller';

const app = express();

app.get('/', (_, res) => res.redirect('/healthz'));

app.get('/healthz', (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: env.ENVIRONMENT,
  });
});

app.get('/feature-flags', listFeatureFlags);

const server = app.listen(env.PORT, () => {
  console.log(`🚀 Server is running: http://localhost:${env.PORT}`);
});

let shuttingDown = false;

async function shutdown(signal: NodeJS.Signals) {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log(`${signal} received, draining HTTP requests`);

  // Leave a margin before Render's default 30-second shutdown deadline.
  setTimeout(() => {
    console.error('Shutdown timed out');
    process.exit(1);
  }, 25_000).unref();

  // Bun can leave a keep-alive socket open after its last response finishes.
  const idleSweep = setInterval(() => server.closeIdleConnections(), 250);
  try {
    // Wait for server.close() before closing the pool used by active requests.
    await server[Symbol.asyncDispose]();
    await db.$client.close();
    console.log('Shutdown complete');
  } catch (error) {
    console.error('Shutdown failed', error);
    process.exitCode = 1;
  } finally {
    clearInterval(idleSweep);
  }
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
