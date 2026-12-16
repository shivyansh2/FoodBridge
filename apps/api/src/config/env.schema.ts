import { z } from "zod";

export const envSchema = z.object({
  DATABASE_URL: z
  .string()
  .url()
  .refine(
    (value) =>
      value.startsWith("postgres://") ||
      value.startsWith("postgresql://"),
    "DATABASE_URL must be a PostgreSQL connection URL",
  ),
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  PORT: z.coerce
    .number()
    .int()
    .min(1)
    .max(65535)
    .default(4000),
});