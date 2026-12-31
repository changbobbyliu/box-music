import express from 'express';
import { env } from '~bff/configs/constants';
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

app.listen(env.PORT, () => {
  console.log(`🚀 Server is running: http://localhost:${env.PORT}`);
});
