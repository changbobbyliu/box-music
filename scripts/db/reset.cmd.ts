import { $ } from 'bun';

const host = (await $`docker context inspect --format '{{.Endpoints.docker.Host}}'`.quiet())
  .text()
  .trim();
if (!host.startsWith('unix:///')) throw new Error('Reset requires a local Docker Unix socket.');

// Keep both steps on the same socket and let ops/.env supply the database settings.
$.env({ PATH: process.env.PATH, HOME: process.env.HOME, DOCKER_HOST: host });
await $`docker compose --env-file ops/.env -f ops/docker-compose.yml down -v`;
await $`just up db`;
