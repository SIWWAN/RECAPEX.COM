// Next's automatic basePath handling covers next/image, next/link, and
// next/script, but not raw url() strings inside inline styles or CSS — those
// need this prefix applied manually to stay correct when deployed under a
// GitHub Pages project subpath (see next.config.ts).
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
