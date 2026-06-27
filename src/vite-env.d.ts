/// <reference types="vite/client" />

declare module "*.JPG" {
  const src: string;
  export default src;
}

declare module "*.jpeg" {
  const src: string;
  export default src;
}

declare module "*.png" {
  const src: string;
  export default src;
}

declare module "react-dom/client" {
  import type { ReactNode } from "react";

  export function createRoot(container: Element | DocumentFragment): {
    render(children: ReactNode): void;
    unmount(): void;
  };
}

declare module "path" {
  const path: {
    resolve(...paths: string[]): string;
  };
  export default path;
}

declare const __dirname: string;
declare const process: {
  env: Record<string, string | undefined>;
};
