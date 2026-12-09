import "dotenv/config";
import { envSchema } from "./env.schema.js";

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error(
    "Invalid environment configuration:",
    parsedEnv.error.issues
  );

  process.exit(1);
}

export const env = parsedEnv.data;