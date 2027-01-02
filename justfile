[default]
[private]
help:
  @bun scripts/help.ts

[group('apps')]
[doc('Run bff commands')]
mod bff 'apps/box-bff/justfile'

[group('apps')]
[doc('Run mobile app commands')]
mod mobile 'apps/box-mobile/justfile'

[group('apps')]
[doc('Run UI Storybook commands')]
mod ui 'packages/ui/justfile'

[group('workspace')]
[doc('Run environment and workspace health checks (toolchain version, etc.). Ex: `just doctor`')]
doctor:
  bun scripts/doctor/bin.ts

[group('db')]
[doc('Run database commands. Ex: `just db gui`')]
[arg('cmd', pattern='gui|migrate|reset', help='gui | migrate | reset (erase local PostgreSQL data)')]
db cmd:
  @bun --env-file=ops/.env scripts/db/bin.ts {{cmd}}

compose := "docker compose --env-file ops/.env -f ops/docker-compose.yml"

[group('apps')]
[doc('Start local PostgreSQL or watch a development profile')]
[arg('profile', pattern='db|keycloak|bff', help='db | keycloak | bff (includes Keycloak and db)')]
up profile='db':
  {{compose}} {{ if profile == 'db' { 'up -d --wait postgres' } else { '--profile ' + profile + ' up --build --watch' } }}

[group('apps')]
[doc('Stop local services, keeping data. Ex: `just down` or `just down keycloak`')]
[arg('profile', pattern='db|keycloak|bff', help='db | keycloak | bff (includes Keycloak and db)')]
down profile='db':
  {{compose}} {{ if profile == 'db' { 'stop postgres' } else { '--profile ' + profile + ' stop' } }}
