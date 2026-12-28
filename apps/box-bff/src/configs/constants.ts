import { z } from 'zod';

const _environmentSchema = z
  // NOTE: only `local` and `staging` is used for now
  .enum(['local', 'development', 'staging', 'production', 'test'])
  .default('development');

const _envSchema = z
  .object({
    PORT: z.coerce.number().int().min(1).max(65535).default(4000),

    // secrets
    BAILIAN_API_KEY: z.string(),
    BAILIAN_BASE_URL: z.string(),
    DB_URI: z.string(),
    ENVIRONMENT: _environmentSchema,
    NODE_ENV: z.enum(['development', 'test', 'production']).optional(),
    NVIDIA_NIM_API_KEY: z.string(),
    NVIDIA_NIM_BASE_URL: z.string(),
    JWT_SECRET: z.string(),
    JWT_EXPIRES_IN: z.string().default('7d'),
    OPENAI_API_KEY_MOX: z.string(),

    // for transforming
    GCP_PRIVATE_KEY: z.string(),
    GCP_PRIVATE_KEY_ID: z.string(),
  })
  .transform(({ GCP_PRIVATE_KEY, GCP_PRIVATE_KEY_ID, ...env }) => {
    const isLocal = env.ENVIRONMENT === 'local';
    const isLowerenv = env.ENVIRONMENT !== 'production';

    return {
      ...env,
      isLowerenv,
      isLocal,
      gcp: {
        clientEmail: 'play-integrity-verifier@boobar-dev.iam.gserviceaccount.com',
        privateKey: GCP_PRIVATE_KEY.replace(/\\n/g, '\n'),
        privateKeyId: GCP_PRIVATE_KEY_ID,
      },
    };
  });

export const C = {
  env: _envSchema.parse(global.Bun?.env ?? process.env),
};
