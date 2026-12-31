import { pgSchema } from 'drizzle-orm/pg-core';

export const featureFlags = pgSchema('bff').table('feature_flags', (t) => ({
  id: t.uuid('id').defaultRandom().primaryKey(),
  name: t.text('name').notNull(),
  description: t.text('description').notNull(),
  status: t
    .text('status', { enum: ['active', 'disabled', 'deleted'] })
    .notNull()
    .default('active'),
  createdAt: t.timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: t.timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
}));
