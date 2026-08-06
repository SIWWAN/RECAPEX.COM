import Image, { type ImageProps } from "next/image";
import { BASE_PATH } from "@/lib/basePath";

// Drop-in replacement for next/image. With images.unoptimized (required for
// static export), Next.js does NOT prepend basePath to string `src` values
// the way it does for its own JS/CSS chunks — so on GitHub Pages project
// subpaths every image would 404 unless we prefix it ourselves here.
export default function Img({ src, ...props }: ImageProps) {
  const finalSrc =
    typeof src === "string" && src.startsWith("/") ? `${BASE_PATH}${src}` : src;
  return <Image src={finalSrc} {...props} />;
}
