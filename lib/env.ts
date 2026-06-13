/**
 * Read a required environment variable at call time (never at import time),
 * so the app can build/boot with placeholders and only fail where a real
 * secret is actually used.
 */
export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value || value.startsWith("placeholder") || value.endsWith("_placeholder")) {
    throw new Error(
      `Missing environment variable: ${name}. Add it to .env.local (see .env.example).`,
    );
  }
  return value;
}

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
