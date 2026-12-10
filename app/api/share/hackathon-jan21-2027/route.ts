// Serve the poster from our own origin: Grove supports GET but returns 404
// for HEAD, which messaging crawlers can use to validate preview images.
const posterUrl = "https://api.grove.storage/c6e96908b70dba76c7bdf39b9c7e4a973b5720996480910ee66253795098ebe5";

export const revalidate = 86400;

export async function GET() {
  const response = await fetch(posterUrl, { next: { revalidate } });
  if (!response.ok) {
    return new Response("Poster temporarily unavailable", { status: 502 });
  }

  const image = await response.arrayBuffer();
  return new Response(image, {
    headers: {
      "Content-Type": "image/jpeg",
      "Content-Length": String(image.byteLength),
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
