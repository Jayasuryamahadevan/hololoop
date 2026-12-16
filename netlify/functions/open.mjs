const PIXEL = Buffer.from("R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=", "base64");

export default async (request) => {
  const url = new URL(request.url);
  const id = (url.searchParams.get("id") || "missing-id").slice(0, 160);

  console.log(JSON.stringify({
    event: "tracked_open",
    id,
    timestamp: new Date().toISOString(),
    userAgent: request.headers.get("user-agent") || null,
    referer: request.headers.get("referer") || null
  }));

  return new Response(PIXEL, {
    status: 200,
    headers: {
      "Content-Type": "image/gif",
      "Content-Length": String(PIXEL.length),
      "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      "Pragma": "no-cache",
      "Expires": "0",
      "Access-Control-Allow-Origin": "*"
    }
  });
};