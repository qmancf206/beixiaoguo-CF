import assert from "node:assert/strict";
import { onRequest } from "../functions/api/v1/[[path]].js";
import { sealMediaSession } from "../functions/media-session.js";

const secret = "test-secret-0123456789abcdef0123456789";
const upstreamUrl = "https://cdn.example.com/video/episode.mp4?signature=diagnostic-only";
const contentKey = "00112233445566778899aabbccddeeff";
const sessionId = "bxg-source-test-session-12345678";

async function makeToken(exp = Date.now() + 60_000) {
  return sealMediaSession({
    v: 1,
    sources: [upstreamUrl, "https://backup.example.net/video/episode.mp4?signature=backup-only"],
    key: contentKey,
    exp,
    episodeId: "episode-test",
    debugSession: sessionId
  }, secret);
}

async function callRoute(token, { method = "GET", configuredSecret = secret } = {}) {
  const request = new Request("https://p.hiu.us.kg/api/v1/media-source/" + token, {
    method,
    headers: { "X-BXG-Session": sessionId }
  });
  const env = configuredSecret ? { BXG_MEDIA_SECRET: configuredSecret } : {};
  return onRequest({ request, env, runtimeName: "Cloudflare Pages" });
}

const token = await makeToken();
const response = await callRoute(token);
assert.equal(response.status, 200, "valid media session should expose its primary upstream URL on explicit request");
const data = await response.json();
assert.equal(data.url, upstreamUrl);
assert.equal(data.host, "cdn.example.com");
assert.ok(Number.isSafeInteger(data.expiresAt));
assert.equal("key" in data, false, "content key must never be returned");
assert.equal(response.headers.get("Cache-Control"), "no-store");
assert.equal(response.headers.get("Referrer-Policy"), "no-referrer");
assert.equal(response.headers.get("X-Robots-Tag"), "noindex, nofollow");

const traceHeader = response.headers.get("X-BXG-Debug") || "";
const trace = decodeURIComponent(traceHeader);
assert.equal(trace.includes(upstreamUrl), false, "signed upstream URL must not be written to response trace");
assert.equal(trace.includes(contentKey), false, "content key must not be written to response trace");
assert.equal(trace.includes(token), false, "encrypted media-session token must be masked in response trace");
assert.match(trace, /media-source\/:token/, "debug trace must redact the session token");

const expiredToken = await makeToken(Date.now() - 1000);
const expired = await callRoute(expiredToken);
assert.equal(expired.status, 410, "expired session should be rejected");

const invalid = await callRoute("not-a-valid-token");
assert.equal(invalid.status, 404, "invalid session should not reveal details");

const missingSecret = await callRoute(token, { configuredSecret: "" });
assert.equal(missingSecret.status, 503, "missing secret should fail closed");

const wrongMethod = await callRoute(token, { method: "POST" });
assert.equal(wrongMethod.status, 405, "source extraction must remain GET-only");

console.log("Media source diagnostic endpoint tests passed.");
