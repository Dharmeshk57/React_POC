// The one place that reads import.meta.env. The rest of the app imports `env`,
// like binding IOptions<T> once in .NET instead of reading IConfiguration everywhere.
// Vite replaces import.meta.env.* with literal values at build time.
const apiUrl = import.meta.env.VITE_API_URL;

// The type says string, but a missing .env still gives undefined at runtime: fail fast and clearly
if (!apiUrl) {
  throw new Error('VITE_API_URL is not set. Add it to .env or .env.local and restart Vite.');
}

export const env = {
  apiUrl,
} as const;
