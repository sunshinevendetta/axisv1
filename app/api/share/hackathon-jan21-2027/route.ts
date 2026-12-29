// Serve the poster from our own origin: Grove supports GET but returns 404
// for HEAD, which messaging crawlers can use to validate preview images.
const posterUrl = "https://api.grove.storage/7c93d832cdcc477a30a95cadd4cd51da75c16159ac84c5d456dd31d50400bc0d";

export const revalidate = 86400;

export async function GET() {
  const response = await fetch(posterUrl, { next: { revalidate } });
  if (!response.ok) {
    return new Response("Poster temporarily unavailable", { status: 502 });
  }

  const image = await response.arrayBuffer();
  return new Response(image, {
    headers: {
      "Content-Type": "image/png",
      "Content-Length": String(image.byteLength),
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
