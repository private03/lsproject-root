import { z } from "zod";

const clientEnvSchema = z.object({
  NEXT_PUBLIC_API_URL: z
    .string()
    .trim()
    .url("Must be a valid URL")
    .refine(
            (value) => {
              try {
                return ["http:", "https:"].includes(new URL(value).protocol);
              } catch {
                return false;
              }
            },
            {
              message: "Must use the http or https protocol",
            },
          )
    .transform((value) => value.replace(/\/+$/, "")),
});

// Keep public variables as direct process.env accesses so Next.js can inline
// them into the browser bundle at build time.
const parsedEnv = clientEnvSchema.safeParse({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
});

if (!parsedEnv.success) {
  const issues = parsedEnv.error.issues
    .map((issue) => `- ${issue.path.join(".")}: ${issue.message}`)
    .join("\n");

  throw new Error(
    `Invalid frontend environment variables:\n${issues}\nCopy frontend/.env.example to frontend/.env.local and provide valid values.`,
  );
}

export const env = {
  apiUrl: parsedEnv.data.NEXT_PUBLIC_API_URL,
} as const;
