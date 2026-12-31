# Box Keycloak and Express Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal** — Authenticate Box users through Keycloak and protect the Express API while keeping a single Aiven PostgreSQL service.

**Architecture** — Run the pinned Keycloak image as an independent service. Express trusts the `box` realm via OpenID Connect (OIDC). Each service owns its database objects and migrations on `pg-box`.

**Tech stack** — Git submodules, Docker Compose, Keycloak, Bun, Express 5, Zod, Drizzle, PostgreSQL 18.

**Spec** — [Design decisions in this plan](#design-decisions), based on the Box Music auth request.

## Design decisions

Compose is for local development only. PostgreSQL runs by default. The optional `keycloak` profile watches the provider and waits for PostgreSQL. The `bff` profile starts all three services. Express waits for healthy PostgreSQL and Keycloak services, applies migrations to local PostgreSQL and watches BFF source files.

The production plan uses Render for Keycloak, a Hugging Face Space for the BFF and Aiven for PostgreSQL. Keep production credentials and startup settings separate from local Compose.

Use Keycloak if Box needs managed login, password recovery, social sign-in or roles and the team can operate the server. A stock Keycloak image would also work for standard OIDC. The reason to pin [box-keycloak](https://github.com/offer-in/box-keycloak/tree/159c78361ccead68a306bbef97937c61680a2d35) is to ship its custom providers alongside Box. The current Kotlin provider labels `POST /realms/{realm}/user/me` for removal. Keep that endpoint out of the login contract.

| On Aiven service `pg-box` | Schema | Identity | Responsibility |
| --- | --- | --- | --- |
| Existing `defaultdb` | `bff` | `box_bff` runtime, `box_migrator` for DDL | Application data and Drizzle migrations |
| New database `authdb` | `kc` | `box_kc` | Keycloak tables and its own Liquibase migrations |

Both existing BFF and root migration URLs target Aiven's `defaultdb`. Keep them pointed there. [Aiven supports additional databases](https://aiven.io/docs/products/postgresql/howto/create-database). Separate databases simplify permissions and migrations, while downtime, CPU, disk, backups and connection capacity remain shared. This is a single-node development setup. Reassess availability and recovery before serving real users.

## Global constraints

- Never ship admin credentials to the BFF, commit secrets, log tokens, or let Drizzle migrate `kc`. Only Keycloak handles passwords. Use `(iss, sub)` for any future application user mapping.
- Use a local disposable PostgreSQL instance for integration tests. Existing root and app environment files point at Aiven. Set test URLs explicitly and reject nonlocal DB hosts in test setup.
- Keep the public issuer identical in discovery, token validation and client configuration. The local issuer is `http://localhost:8080/realms/box`. Use HTTPS outside loopback development.
- Budget for one replica each. The verified [free plan](https://aiven.io/docs/products/postgresql/concepts/pg-free-tier) has 1 GB RAM, 1 GB disk, 20 connections and no managed pooler. Begin with a Keycloak maximum of 5 and Bun maximum of 4. Check usable slots and existing clients before deployment. Allow for reserved connections, migrations, administration and overlapping restarts.

## Review focus

1. A clean checkout with SSH access resolves the exact Keycloak commit.
2. On Aiven, a BFF credential cannot read or modify Keycloak tables and vice versa.
3. A restart preserves realm settings and the external issuer.
4. A token for another audience or issuer never authenticates a Box user.
5. A signed-in user without flag management rights cannot change flags.

---

### Task 1 — Pin and build the Keycloak service

**Files** — Add `.gitmodules`, `apps/box-keycloak` (gitlink) and checkout instructions in `README.md`. Bun skips the Gradle directory because it has no `package.json`.

- [ ] Confirm `git ls-remote --symref git@github.com:offer-in/box-keycloak.git HEAD` and review any changes since inspected commit `159c783`. Check that `test -f apps/box-keycloak/Dockerfile` initially fails.
- [ ] From the repository root, add the submodule and pin the reviewed revision. Use the commands below for the inspected snapshot only. Check for current security fixes before deploying and keep the Gradle SPI version aligned with the image tag (both currently `26.8.4`).

```sh
git submodule add git@github.com:offer-in/box-keycloak.git apps/box-keycloak
git -C apps/box-keycloak checkout --detach 159c78361ccead68a306bbef97937c61680a2d35
git add .gitmodules apps/box-keycloak
git submodule status --recursive
docker build -t box-keycloak:local apps/box-keycloak
```

- [ ] Document `git clone --recurse-submodules` and `git submodule update --init --recursive` for existing clones. CI needs read access to both repos and verified GitHub host keys. Update the gitlink explicitly after upstream changes. Keep the Box realm and deployment config in the parent repo.
- [ ] Commit only the submodule and README paths. Verify a clean recursive checkout builds the same SHA. Preserve the unrelated staged BFF changes in this worktree.

### Task 2 — Provision two databases and bound the pools

**Files** — Keep the local bootstrap in `ops/postgres/init/01-schemas.sql`. Add `ops/postgres/check-access.sh` and `ops/postgres/README.md`. Update `ops/.env.example`, `ops/docker-compose.yml`, `apps/box-bff/src/db/dbManager.ts` and `apps/box-bff/drizzle.config.ts`.

- [ ] Write and run `bash ops/postgres/check-access.sh` against a local fixture. Verify that the shared application role can run Drizzle migrations in `defaultdb.bff` and create tables in `authdb.kc`. Test role isolation separately for the hosted configuration. Missing databases or credentials must fail the test.
- [ ] In Compose correct the unqualified image name to a verified `postgres:18` tag pinned by digest. Use the PostgreSQL 18 data mount at `/var/lib/postgresql` for a **new** test volume. Preserve existing volumes and document upgrade steps separately. Run Compose with `docker compose --env-file ops/.env -f ops/docker-compose.yml` throughout.
- [ ] Locally use the same `DB_USER` and `DB_PASSWORD` for BFF migrations, runtime and Keycloak. Keep independent passwords on Aiven. In Aiven use **Data management → Databases** and service users, then apply reviewed grants with the database owner. Inventory existing owners and roles first. Give `box_kc` ownership of schema `kc` and `box_migrator` ownership of `bff` and its managed objects. Grant `box_bff` schema usage and needed DML on current and future app tables and sequences. Keep migration history write access restricted to the migrator.
- [ ] Review [PostgreSQL PUBLIC privileges](https://www.postgresql.org/docs/current/ddl-priv.html). Revoke public connect on the new dedicated database and explicitly allow its owner, `box_kc` and required operational roles. Restrict access on existing `defaultdb` only after accounting for other users. Audit public schema creation and inherited grants. Avoid broad revokes that could disrupt Aiven.
- [ ] Keep runtime `DB_URI` and the Drizzle migration credential separate. Pass `MIGRATION_DB_URI` only to the migration command, change Drizzle's URL check accordingly and preserve its `bff` filter. Cap Bun SQL via `new SQL(C.env.DB_URI, { max: 4 })`. Set `KC_DB_POOL_INITIAL_SIZE=1`, `KC_DB_POOL_MIN_SIZE=1`, `KC_DB_POOL_MAX_SIZE=5`. Use the direct PostgreSQL port for Keycloak.
- [ ] Configure `KC_DB=postgres`, `KC_DB_SCHEMA=kc`, username from `DB_USER` and `KC_DB_URL=jdbc:postgresql://postgres:5432/authdb` locally. On Aiven use its actual host and port with `/authdb?sslmode=verify-full&sslrootcert=/run/secrets/aiven-ca.pem`. Verify the CA and hostname for the BFF and migration clients too. A wrong CA must fail.
- [ ] Test first boot and restart locally, including `just db migrate` against the fixture and the access checks. Use explicit provisioning on existing databases because Docker init scripts only run on empty storage. Check for any existing `kc` data before bootstrapping, and stop for a backed-up migration if populated. Commit this change separately.

### Task 3 — Create the realm manually when Keycloak is running

- [ ] Run `just up keycloak` for local development. PostgreSQL is the base service and Compose Watch rebuilds Keycloak. Configure realms manually.
- [ ] In the Keycloak Admin Console, create the `box` realm. Keep user registration disabled, enable brute-force protection and add invited users manually.
- [ ] Create the `box-bff` API client and `flags-admin` client role in the console. Disable Direct Access Grants and implicit flow.
- [ ] Check the issuer and public keys using `$OIDC_ISSUER/.well-known/openid-configuration`. Restart Keycloak and verify the realm and its settings persist.

### Task 4 — Connect React Native to Keycloak and verify identity

**Decision** — Prioritize security. Use the system authentication session for interactive [authorization code with PKCE S256](https://www.rfc-editor.org/rfc/rfc9700.html). Keep routine returns to the app native while the session is valid. If even the initial system browser UI is unacceptable, evaluate a native passkey provider and its server-side verification, recovery, account linking and session lifecycle before committing to the issuer. That would change this design. Keycloak-hosted passkeys still involve the system browser.

**Files** — Update `apps/box-bff/package.json`, `bun.lock`, `apps/box-bff/src/configs/constants.ts`. Create `apps/box-bff/src/auth/identity.ts`, `authenticate.ts` and `authenticate.test.ts` in that auth directory.

**Interface** — `type Identity = { issuer: string, subject: string, roles: string[] }`. Export `authenticate: RequestHandler` from `authenticate.ts`. Set `res.locals.identity` only after successful verification. Never accept caller-supplied roles.

- [ ] Write failing Bun tests with an ephemeral local signing key and mock discovery/JWKS. Assert a valid token maps to the correct identity, and a missing, expired, tampered, wrong-realm, wrong-audience or ID token returns 401. Missing client roles must produce an empty list. Run `bun test apps/box-bff/src/auth`.
- [ ] Add Zod configuration for `OIDC_ISSUER` and `OIDC_AUDIENCE=box-bff`. Only allow loopback HTTP locally. Remove the unused `JWT_SECRET` and `JWT_EXPIRES_IN` requirements. Confirm other required settings are supplied before starting Express.
- [ ] Use `jose` under Bun to verify access tokens against cached keys from trusted discovery, allow only the configured signing algorithm (start with RS256), require issuer, [API audience](https://www.keycloak.org/docs/latest/server_admin/index.html#_audience), subject, expiry and Keycloak access-token type. Enforce time claims and pin the permitted login client via `azp`. Handle key rotation, fail closed on unavailable keys and distinguish provider failures (503) from invalid credentials (401). No per-request profile call.

**React Native sign-in** — The mobile source is outside this checkout. Record callback domains, app identifiers and test results in `ops/keycloak/README.md` when the app is available.

- [ ] In the Admin Console, register public client `box-native` with no embedded secret. Enable Standard Flow and require PKCE S256. Set `directAccessGrantsEnabled: false` and `implicitFlowEnabled: false`. Neither Express nor the app should collect Keycloak passwords. Add the `box-bff` audience to access tokens only and map client roles under `resource_access["box-bff"].roles`.
- [ ] Follow [OAuth for native apps](https://www.rfc-editor.org/rfc/rfc8252.html). Use a maintained native OIDC library such as [react-native-app-auth](https://github.com/FormidableLabs/react-native-app-auth), the system authentication session and exact verified HTTPS callbacks (iOS Universal Links and Android App Links). Verify callback support in the chosen library and supported OS versions. Require state and nonce validation. Reject unsolicited redirects. Exclude embedded WebViews.
- [ ] Brand the Keycloak page. Test [Keycloak passkeys](https://www.keycloak.org/docs/latest/server_admin/) with user verification required on both mobile platforms, including enrollment, lost-device recovery and MFA. Keep OS security indicators visible.
- [ ] Keep access tokens in memory. Protect refresh tokens with iOS Keychain or Android Keystore-backed encrypted storage. Enable refresh token rotation, serialize refreshes, replace stored tokens atomically and respect server idle and maximum session limits. Send only access tokens to Express as `Authorization: Bearer …`. Local biometric unlock may guard stored credentials. It cannot replace server authentication.
- [ ] Test on real iOS and Android devices. Cancelled sign-in and invalid callbacks must leave the app signed out. A normal relaunch with a valid refresh token should restore access without browser UI. A rejected refresh should clear invalid credentials and require interactive sign-in. Preserve credentials on transient network failures. On logout clear local credentials, revoke refresh access and end Keycloak SSO. Document that provider logout can show system UI and existing access tokens can remain valid until expiry.
- [ ] Verify Direct Access Grants are disabled on the deployed client. Rerun `bun test apps/box-bff/src/auth` and `bun run typecheck`. Test a real sign-in and a rotated signing key locally. Commit the client configuration and verifier.

### Task 5 — Protect Express routes and roll out

**Files** — Extract `createApp(): Express` to `apps/box-bff/src/app.ts` from `src/main.ts`, keeping the listener in `main.ts`. Modify `apps/box-bff/src/modules/feature-flags/feature-flags.controller.ts`. Add `apps/box-bff/src/auth/requireRole.ts`, `apps/box-bff/src/app.test.ts` and rollout notes in `README.md`.

**Proposed policy** — Confirm whether any client must read flags before login. Keep user-specific and administrative data protected. Expose a separate allowlisted bootstrap response if required.

| Route | Access | Expected result |
| --- | --- | --- |
| `GET /`, `GET /healthz` | Public | Redirect, 200 |
| `GET /me` | Authenticated | 200 with subject and application roles |
| `GET /feature-flags`, `GET /feature-flags/:id` | Authenticated | Existing controller behavior |
| Flag POST, PATCH and DELETE | `flags-admin` | Existing controller behavior |

- [ ] Write route tests for anonymous requests (401), signed-in users without the role (403 for writes), and permitted reads and writes. Assert rejected writes never call the database. Verify public probes stay available even if Keycloak is down. Run `bun test apps/box-bff/src/app.test.ts` to confirm the unprotected routes fail these tests.
- [ ] Mount `authenticate` before the protected routes. Export `requireRole(role: string): RequestHandler` and apply it before each mutation. Preserve the existing Zod error handler, 404s and soft deletes. Rerun `bun test apps/box-bff` and `bun run typecheck`. Commit the tested routes.
- [ ] Rehearse with a fresh local stack and two test users. Confirm 401, 403 and successful admin writes, restart persistence and role changes after token renewal. Back up before provisioning hosted databases. Verify available connections, disk, TLS, migrations, issuer and the two-user smoke test in staging before switching traffic. Do not generate new migrations against the hosted database during rollout.
- [ ] Monitor active connections, disk, login latency and auth failures. Increase capacity before scaling replicas if headroom is low. On failure block protected traffic and restore the last working authenticated release. For the first rollout keep private routes offline. Preserve both databases and restore from a tested backup if a Keycloak schema upgrade is incompatible with rollback.
