[default]
[private]
help:
  @bun scripts/help.ts

[group('apps')]
[doc('Run bff commands')]
mod bff 'apps/box-bff/justfile'

[group('workspace')]
[doc('Run environment and workspace health checks (toolchain version, etc.). Ex: `just doctor`')]
doctor:
  bun scripts/doctor/bin.ts

[group('db')]
[doc('Run database commands. Ex: `just db gui`')]
[arg('cmd', pattern='gui', help='gui')]
db cmd:
  @bun scripts/db/bin.ts {{cmd}}
