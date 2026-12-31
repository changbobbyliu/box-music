// `just db` only accepts the names in its `pattern`, so keep the two in sync.
const commands = {
  gui: () => import('./start-gui.cmd.ts'),
  migrate: () => import('./migrate.cmd.ts'),
  reset: () => import('./reset.cmd.ts'),
};

const command = process.argv[2] as keyof typeof commands;
if (!command || !commands[command]) {
  console.error(`Unknown command: ${process.argv[2]}`);
  process.exit(1);
}

await commands[command]();
