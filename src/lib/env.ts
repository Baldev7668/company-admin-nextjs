
import "server-only";

// Required environment variable read karne ka helper.
function getRequiredEnv(name: string): string {
  const value = process.env[name];

  // Variable missing hai to clear error throw karo.
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

// Application ke server-side environment variables.
export const serverEnv = {
  // Authentication session ka secret.
  get sessionSecret() {
    return getRequiredEnv("SESSION_SECRET");
  },

  // Backend API ka base URL.
  get apiBaseUrl() {
    return getRequiredEnv("API_BASE_URL");
  },
};
