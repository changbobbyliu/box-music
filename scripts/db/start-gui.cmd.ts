const dbUrl = process.env.DB_URI;

if (!dbUrl) throw new Error('DB_URI is not set');

// Inside pgweb, localhost points to the container itself.
const url = new URL(dbUrl);
if (['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) {
  url.hostname = 'host.docker.internal';
  if (!url.searchParams.has('sslmode')) url.searchParams.set('sslmode', 'disable');
}

const childProcess = Bun.spawn(
  [
    'docker',
    'run',
    '--rm',
    '--name',
    'pgweb',
    '-p',
    '127.0.0.1:8090:8081',
    '-e',
    'PGWEB_DATABASE_URL',
    'sosedoff/pgweb:0.17.0',
  ],
  {
    env: {
      ...process.env,
      PGWEB_DATABASE_URL: url.href,
    },
    stdout: 'pipe',
  },
);

// pgweb prints its address from inside the container, so swap in the host one.
const decoder = new TextDecoder();
for await (const chunk of childProcess.stdout) {
  const text = decoder.decode(chunk, { stream: true });
  process.stdout.write(
    text.replace(/To view database open .*/, '🖥️  pgweb up: http://localhost:8090'),
  );
}

process.exit(await childProcess.exited);
