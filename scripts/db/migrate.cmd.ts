if (!process.env.DB_URI) throw new Error('Set DB_URI in ops/.env or the shell');

for (const step of ['generate', 'migrate']) {
  const { exitCode } = Bun.spawnSync(['bunx', 'drizzle-kit', step], {
    cwd: `${import.meta.dir}/../../apps/box-bff`,
    // Drizzle needs a terminal to ask about column renames.
    stdio: ['inherit', 'inherit', 'inherit'],
  });
  if (exitCode !== 0) process.exit(exitCode);
}
