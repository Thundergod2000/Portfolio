interface ImportMetaEnv {
  readonly VITE_GEMINI_API_KEY?: string;
  readonly VITE_APP_URL?: string;
  readonly VITE_GITHUB?: string;
  readonly VITE_LINKEDIN?: string;
  readonly VITE_EMAIL?: string;
  readonly VITE_LOCATION?: string;
  readonly [key: string]: string | undefined;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
