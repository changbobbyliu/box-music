import { join } from 'node:path';
import { styleText } from 'node:util';

import { checkEnv } from './check-env.ts';

const root = join(import.meta.dir, '../..');
const pkg = await Bun.file(join(root, 'package.json')).json();
const toolVersions = await Bun.file(join(root, '.tool-versions')).text();

/** Returns the version a command reports, or undefined if it isn't installed. */
function versionOf(command: string): string | undefined {
  if (!Bun.which(command)) return undefined;
  const output = Bun.spawnSync([command, '--version']).stdout.toString();
  return output.match(/\d+\.\d+\.\d+/)?.[0];
}

const checks = [
  { name: 'bun', found: Bun.version, want: toolVersions.match(/^bun (\S+)/m)?.[1] },
  { name: 'node', found: versionOf('node'), want: pkg.engines?.node },
  // The justfile relies on `--usage`, added in just 1.46.
  { name: 'just', found: versionOf('just'), want: '>=1.46.0' },
  // `bun check` uses the TypeScript built into Bun, so it has to match the pin.
  { name: 'typescript', found: process.versions.typescript, want: pkg.catalog?.typescript },
];

function report(name: string, ok: boolean, message: string) {
  if (!ok) process.exitCode = 1;
  const mark = ok ? styleText('green', '✓') : styleText('red', '✗');
  console.log(`${mark} ${name.padEnd(12)}${message}`);
}

for (const { name, found, want } of checks) {
  const ok = Boolean(found && want && Bun.semver.satisfies(found, want));
  report(name, ok, `${(found ?? 'missing').padEnd(10)}want ${want ?? 'no version set'}`);
}

const env = await checkEnv(root);
report('ops/.env', env.ok, env.message);
