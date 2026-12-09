import groveMediaTypes from "@/src/content/grove-media-types.json";

export function detectMediaKind(url: string): "none" | "model" | "video" | "other" {
  if (!url) return "none";
  const known = (groveMediaTypes as Record<string, "model" | "video">)[url];
  if (known) return known;
  const pathname = url.split(/[?#]/)[0].toLowerCase();
  if (/\.(glb|gltf)$/.test(pathname)) return "model";
  if (/\.(mp4|webm|mov|m4v)$/.test(pathname)) return "video";
  return "other";
}
