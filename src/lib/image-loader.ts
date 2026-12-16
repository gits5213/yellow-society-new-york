import { withBasePath } from "@/config/site";

export default function imageLoader({ src }: { src: string; width: number; quality?: number }) {
  return withBasePath(src);
}
