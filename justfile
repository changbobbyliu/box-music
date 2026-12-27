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
