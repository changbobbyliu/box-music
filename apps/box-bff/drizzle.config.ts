import { defineConfig } from 'drizzle-kit';

const url = process.env.DB_URI?.trim();
if (!url) {
  throw new Error('DB_URI is required for drizzle-kit (set in .env.local or the shell)');
}

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/db/schema.ts',
  out: './drizzle',
  schemaFilter: ['bff'],
  migrations: {
    table: '__drizzle_migrations',
    schema: 'bff',
  },
  dbCredentials: {
    url,
  },
});
