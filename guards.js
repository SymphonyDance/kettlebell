const WRITE_METHODS = new Set(["POST", "PUT", "DELETE"]);

export const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
].join("; ");

function headerValue(headers, name) {
  if (!headers) return undefined;
  const raw = typeof headers.get === "function"
    ? headers.get(name)
    : headers[name] ?? headers[name.toLowerCase()];
  if (Array.isArray(raw)) return raw.join(", ");
  return raw === null ? undefined : raw;
}

/** null si la requête peut continuer. 415 ou 403 sinon. */
export function writeGuard(req) {
  if (!req || !WRITE_METHODS.has(req.method)) return null;
  const type = String(headerValue(req.headers, "content-type") || "")
    .split(";")[0]
    .trim()
    .toLowerCase();
  if (type !== "application/json") return 415;
  const site = headerValue(req.headers, "sec-fetch-site");
  if (site !== undefined && String(site).trim().toLowerCase() !== "same-origin") return 403;
  return null;
}
