export function cachePublic(request, response, next) {
  if (request.method === "GET" || request.method === "HEAD") {
    response.set("Cache-Control", "public, max-age=30, stale-while-revalidate=120");
  }
  next();
}
