import { z } from 'zod';

const serverSchema = z.object({
  MONGODB_URI: z.string(),
  JWT_SECRET: z.string(),
});

export const env = serverSchema.parse(process.env);