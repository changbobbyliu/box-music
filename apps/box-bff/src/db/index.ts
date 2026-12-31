import { SQL } from 'bun';
import { drizzle } from 'drizzle-orm/bun-sql';
import { env } from '~bff/configs/constants';

const client = new SQL(env.DB_URI, {
  max: 4,
  tls: env.DB_CA_CERT ? { ca: env.DB_CA_CERT, rejectUnauthorized: true } : undefined,
});

export const db = drizzle(client);
