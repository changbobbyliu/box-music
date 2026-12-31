import { ne } from 'drizzle-orm';
import type { RequestHandler } from 'express';
import { db } from '~bff/db';
import { featureFlags } from '~bff/db/schema';

export const listFeatureFlags: RequestHandler = async (_req, res) => {
  const flags = await db.select().from(featureFlags).where(ne(featureFlags.status, 'deleted'));
  res.json(flags);
};
