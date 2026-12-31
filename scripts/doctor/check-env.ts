import { join } from 'node:path';
import { parseEnv } from 'node:util';

export async function checkEnv(root: string) {
  const envFile = Bun.file(join(root, 'ops/.env'));
  if (!(await envFile.exists())) {
    return { ok: false, message: 'missing — run `cp ops/.env.example ops/.env`' };
  }

  const example = parseEnv(await Bun.file(join(root, 'ops/.env.example')).text());
  const env = parseEnv(await envFile.text());
  const missing = Object.keys(example).filter((key) => !env[key]?.trim());
  if (missing.length) {
    return {
      ok: false,
      message: `missing or empty — ${missing.join(', ')} (see ops/.env.example)`,
    };
  }

  return { ok: true, message: 'all required settings present' };
}
