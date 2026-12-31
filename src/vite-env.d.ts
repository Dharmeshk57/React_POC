/// <reference types="vite/client" />

// Declaration merging: adds our variables to Vite's ImportMetaEnv interface,
// so import.meta.env.VITE_API_URL is typed and a typo is a compile error.
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
