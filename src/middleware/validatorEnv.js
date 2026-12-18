import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().default(9000),
  MONGO_URI: z.string(),
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().default(60000),
  RATE_LIMIT_MAX: z.coerce.number().default(100),
});

function validateEnv() {
  const parsedEnv = envSchema.safeParse(process.env);

  if (!parsedEnv.success) {
    console.error("INVALID ENVs");
    console.error(parsedEnv.error.flatten().fieldErrors);
    process.exit(1);
  }
  return parsedEnv.data;
}
export default validateEnv;
