import { createApp } from './app.js';
import { env } from './config/env.js';
const server = createApp().listen(env.PORT, env.HOST, () =>
  console.log(`API JCE Rennes : http://${env.HOST}:${env.PORT}`),
);
for (const signal of ['SIGINT', 'SIGTERM'])
  process.on(signal, () => server.close(() => process.exit(0)));
