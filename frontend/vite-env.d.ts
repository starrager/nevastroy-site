/// <reference types="vite/client" />

interface Window {
  ym?: (id: number, action: string, ...args: any[]) => void;
}