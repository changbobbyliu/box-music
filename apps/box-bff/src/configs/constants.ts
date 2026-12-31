import { z } from 'zod';

export const env = z
  .object({
    DB_URI: z.url({ protocol: /^postgres(ql)?$/ }),
    DB_CA_CERT: z.string().optional(),
    ENVIRONMENT: z
      .enum(['local', 'development', 'staging', 'production', 'test'])
      .default('development'),
    PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  })
  .parse(process.env);
