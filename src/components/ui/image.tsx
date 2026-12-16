import NextImage, { type ImageProps } from "next/image";
import { withBasePath } from "@/config/site";

export function Image({ src, ...props }: ImageProps) {
  return <NextImage {...props} src={typeof src === "string" ? withBasePath(src) : src} />;
}
