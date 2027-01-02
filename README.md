# box-music

## Local BFF

Run `bun install`, then `just doctor` to check the toolchain and required settings in `ops/.env`. On first setup, follow the prompt to copy `ops/.env.example` to `ops/.env`.

```sh
just up db
just db migrate
just bff dev
```

Expect `GET http://localhost:4000/healthz` to return 200 and `GET http://localhost:4000/feature-flags` to return `[]` on a fresh database. Use `just db gui` to edit `bff.feature_flags` directly. Both active and disabled flags appear on the next request. Deleted flags stay hidden.

For the full Compose watch workflow, initialize Keycloak with `git submodule update --init --recursive` and run `just up bff` instead of the three commands above. This starts PostgreSQL, Keycloak and the BFF and applies existing migrations.

`just down bff` stops the stack and keeps data. **`just db reset` erases both BFF and Keycloak data** from the local PostgreSQL volume.

## Mobile app and UI Storybook

To preview Storybook in a browser, run `just ui dev` and open [localhost:8082](http://localhost:8082). If Storybook’s Metro server is already running, open the link directly. Web support is limited to Storybook.

iOS requires Xcode 27 or later. Each command below builds, installs and starts Metro. The iOS device defaults to iPhone Duo, and Android uses the running emulator or connected device.

```sh
just mobile ios                  # apps/box-mobile
just ui ios "iPad Pro 11-inch (M5)"   # packages/ui Storybook
just mobile android
just ui android
```

On a foldable Android emulator, `adb emu fold` and `adb emu unfold` switch screens.

- Sign-in is simulated: any valid email with a password of 8 or more characters works. `fail@example.com` shows the error state.
- `packages/ui/src` goes from `atoms` to `pages`. Pages take data and callbacks as props, and the app supplies them.
- To add a theme, add its label and scheme to `THEMES` in [theme-config.ts](packages/ui/src/theme/theme-config.ts) and its matching `@variant` to [themes.css](packages/ui/src/theme/themes.css). Restart Metro for both apps to refresh the generated types.

## Render staging

Connect the GitHub `main` branch with the Node.js runtime. Leave Root Directory empty so Bun can resolve workspace dependencies and TypeScript aliases.

- Build with `bun install --frozen-lockfile --production --filter @boobareth/bff && cd apps/box-bff && bun run build`. The filter skips the mobile packages.
- Start with `cd apps/box-bff && bun run start`. Keep the minified `dist/main.js` and its bytecode cache `dist/main.js.jsc` together.
- Set `BUN_VERSION=1.5.0`, `NODE_ENV=production` and `ENVIRONMENT=staging`. Render supplies `PORT`.
- Set `BUN_INSTALL_GLOBAL_STORE=0` so installed packages stay inside the Render build directory.
- Store the read-only PostgreSQL URI with `sslmode=verify-full` in `DB_URI` and the Aiven project CA in `DB_CA_CERT` (PEM). Apply migrations separately.
- Use `/healthz` for liveness and `/feature-flags` to verify database access. Flag data is publicly readable, so keep sensitive information out of it.
