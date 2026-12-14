/// <reference types="vite/client" />

interface Window {
  ym?: (id: number, action: string, ...args: any[]) => void;
}

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_EMAILJS_SERVICE_ID: string;
  readonly VITE_EMAILJS_TEMPLATE_ID: string;
  readonly VITE_EMAILJS_PUBLIC_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}