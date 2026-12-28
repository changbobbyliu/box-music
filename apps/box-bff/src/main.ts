import express from 'express';
import { C } from '~bff/configs/constants';

const app = express();

app.get('/', (_, res) => res.redirect('/healthz'));

app.get('/healthz', (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: C.env.ENVIRONMENT,
  });
});

app.listen(C.env.PORT, () => {
  console.log(`🚀 Server is running: http://localhost:${C.env.PORT}`);
});
