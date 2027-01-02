# Box Music staging deployment

| Service | Source | Aiven database / schema |
| --- | --- | --- |
| [BFF](https://dashboard.render.com/web/srv-dcqumd59el5s73a8r4jg/deploys) | [box-music](https://github.com/changbobbyliu/box-music) · `main` | `defaultdb` / `bff` |
| [Keycloak](https://dashboard.render.com/web/srv-dcqsv0h42hec73cpg27g/events) | `ghcr.io/offer-in/box-keycloak:staging` | `authdb` / `kc` |

- Deploy changed services one at a time. Aiven `pg-box` allows 20 connections total.
- Cloudflare CNAMEs `box` and `auth` use DNS only and automatic TTL.

## Local setup

Run from the repo root. If `ops/.env` is missing, run `cp ops/.env.example ops/.env`.

```sh
git submodule update --init --recursive
bun install --frozen-lockfile
just doctor
```

### `just up bff` — Docker Compose watch mode

- Starts PostgreSQL.
- Starts Keycloak after PostgreSQL passes its health check.
- Applies existing BFF migrations after Keycloak passes its health check.
- Starts the BFF on port `4000` with Bun watch mode.
- Rebuilds Keycloak when watched files change.

### Stop or reset

- `just down bff` stops all three containers and keeps the data.
- **`just db reset` erases the local PostgreSQL volume** (including `authdb` and `defaultdb`) and restarts PostgreSQL.

## BFF migrations

### Generate and apply locally

1. Edit [schema.ts](../apps/box-bff/src/db/schema.ts).
2. Check that `DB_URI` points to local PostgreSQL. Shell values override `ops/.env`.
3. Run `just up db`, then `just db migrate` to **generate and apply** SQL.
4. Review and commit the schema, [SQL, journal and snapshots](../apps/box-bff/drizzle/).

### Apply on Aiven before the BFF deploy

- Apply only reviewed migrations. `0000_feature_flags` is already applied.
- Check out the release commit and install dev dependencies.
- Confirm a restore point before risky changes.
- Defer incompatible drops until the old BFF is retired.
- Set `MIGRATION_DB_URI` securely in your shell. Keep it out of Render.
  - Use a login with DDL rights on `pg-box` → `defaultdb`, port `10678`.
  - Set `sslmode=verify-full` and `sslrootcert` to the local Aiven CA path.

```sh
(
  cd apps/box-bff &&
  DB_URI="${MIGRATION_DB_URI:?Set the staging migration URI first}" \
    bun --no-env-file ./node_modules/drizzle-kit/bin.cjs migrate
)
```

Grant `box_bff` read access to new tables only as needed.

### Verify on Aiven

Run in the SQL Editor on `defaultdb`.

```sql
SELECT id, hash, created_at
FROM bff.__drizzle_migrations
ORDER BY created_at DESC
LIMIT 5;
```

- Compare `hash` with `shasum -a 256 apps/box-bff/drizzle/*.sql` locally.
- Compare `created_at` with `when` in the [Drizzle journal](../apps/box-bff/drizzle/meta/_journal.json).

## Deploy the BFF

1. Run `bun run typecheck` and `(cd apps/box-bff && bun run build)`.
2. Push to `main`. Auto-Deploy is **Off**.
3. In [Render](https://dashboard.render.com/web/srv-dcqumd59el5s73a8r4jg/deploys), choose **Manual Deploy → Deploy latest commit** or select a specific commit.
4. Check the commit SHA and wait for **Live**.

### Check the BFF

- [Process health](https://box.boobareth.com/healthz) — HTTP 200, `status=ok`, `environment=staging`.
- [Database access](https://box.boobareth.com/feature-flags) — HTTP 200, JSON array of active and disabled flags.
- Edit flags in Aiven. **Flags are public.** The BFF skips token validation.

## Deploy Keycloak

1. Commit and push changes to [box-keycloak](https://github.com/offer-in/box-keycloak).
2. Start from a clean submodule. Sign in to GHCR with Docker.
3. Run `(cd apps/box-keycloak && just build)`. **This pushes the Linux amd64 image to `:staging`.**
4. Record the image digest. Commit the updated submodule pointer in `box-music`.
5. In [Render](https://dashboard.render.com/web/srv-dcqsv0h42hec73cpg27g/events), choose **Manual Deploy → Deploy latest reference**.
6. Verify the image digest. Check the startup logs for Liquibase migrations in `authdb.kc`.

### Check Keycloak

- [Realm discovery](https://auth.boobareth.com/realms/box/.well-known/openid-configuration) — HTTP 200, issuer `https://auth.boobareth.com/realms/box`.
- Test `box-native` with authorization code and PKCE S256 in Postman. Mobile sign-in is simulated.
- Keycloak serves `POST /realms/box/user/me`.
- Verify permanent access in the [Admin Console](https://auth.boobareth.com/admin/) before removing the bootstrap account.

## If a deploy fails

- Check Render logs and the live commit or image digest.
- Roll back to a previous commit or digest only if it supports the current schema.
- **A code rollback leaves migrations in place.** Fix schema issues with a reviewed migration.

## Render settings

### BFF

- Use the [README build and start commands](../README.md#render-staging). Leave Root Directory blank.
- Expect `main.js.jsc` at build time and `bun --no-env-file dist/main.js` at startup.
- `DB_URI` holds the read-only `box_bff` URI with `sslmode=verify-full`.
- `DB_CA_CERT` holds the Aiven CA in PEM format.
- The BFF uses up to four connections. It skips migrations on Render.

### Keycloak

- Run one Keycloak 26.8.4 instance with `start --optimized`.
- Store `KC_DB_PASSWORD` as a secret and `aiven-ca.pem` as a Render secret file.
- Set the health check path to `/realms/master/.well-known/openid-configuration`.

```dotenv
KC_HOSTNAME=https://auth.boobareth.com
KC_HTTP_ENABLED=true
KC_HTTP_PORT=10000
KC_PROXY_HEADERS=xforwarded
KC_HEALTH_ENABLED=true
KC_CACHE=local
JAVA_OPTS_KC_HEAP="-Xms64m -Xmx256m"

KC_DB=postgres
KC_DB_SCHEMA=kc
KC_DB_USERNAME=box_kc
KC_DB_URL=jdbc:postgresql://<aiven-host>:10678/authdb?sslmode=verify-full&sslrootcert=/etc/secrets/aiven-ca.pem
KC_DB_POOL_INITIAL_SIZE=1
KC_DB_POOL_MIN_SIZE=1
KC_DB_POOL_MAX_SIZE=5
```
