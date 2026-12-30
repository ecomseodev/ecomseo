/*
 * Run with `npm test` (Node 22.18 or newer, which can import the .ts file directly).
 * Runs offline. Set LIVE=1 to also check real websites and a real public redirect.
 */
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { registerHooks } from "node:module";
import { after, before, beforeEach, test } from "node:test";
import { BlockedAddressError, createGuardedFetch, fetchPublicUrl, isBlockedAddress } from "./safeFetch.ts";

// linkChecker.ts imports its neighbours without a file extension, which Node needs.
registerHooks({
  resolve: (name, context, next) => next(/^\.\/\w+$/.test(name) ? `${name}.ts` : name, context),
});
const { checkLink, fetchPage, sitemapUrls } = await import("./linkChecker.ts");

let canary; // stands in for an internal service: it must never be reached
let site; // stands in for a public website, on ::1
let hits = 0;
let lastHeaders;
let canaryPort;
let siteUrl;

// Treats ::1 as public so redirects can be tested offline. 127.0.0.1 stays refused.
const testFetch = createGuardedFetch((ip) => ip !== "::1" && isBlockedAddress(ip));

const listen = (server, host) =>
  new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, host, () => resolve(server.address().port));
  });

before(async () => {
  canary = createServer((req, res) => {
    hits++;
    res.end("internal secret");
  });
  canaryPort = await listen(canary, "127.0.0.1");

  site = createServer((req, res) => {
    lastHeaders = req.headers;
    const { pathname, searchParams } = new URL(req.url, "http://site");
    if (pathname === "/redirect") {
      res.writeHead(302, { location: searchParams.get("to") }).end();
    } else {
      res.end("hello");
    }
  });
  siteUrl = `http://[::1]:${await listen(site, "::1")}`;
});

after(() => {
  canary.closeAllConnections();
  canary.close();
  site.closeAllConnections();
  site.close();
});

beforeEach(() => {
  hits = 0;
});

/** Fails unless the URL was refused by our guard, rather than by a timeout or a closed port. */
const assertRefused = async (promise) => {
  await assert.rejects(promise, (err) => {
    assert.equal(err.message, "fetch failed");
    assert.ok(err.cause instanceof BlockedAddressError, `cause was ${err.cause}`);
    return true;
  });
  assert.equal(hits, 0, "the internal service was reached");
};

test("the canary itself is reachable without the guard", async () => {
  assert.equal(await (await fetch(`http://127.0.0.1:${canaryPort}/`)).text(), "internal secret");
});

for (const host of [
  "127.0.0.1",
  "localhost",
  "localhost.",
  "2130706433", // 127.0.0.1 as a number
  "0x7f.1",
  "0.0.0.0",
  "10.0.0.1",
  "172.16.0.1",
  "192.168.1.1",
  "169.254.169.254",
  "100.64.0.1",
  "[::1]",
  "[::]",
  "[::ffff:127.0.0.1]",
  "[::ffff:a9fe:a9fe]",
  "[64:ff9b::7f00:1]",
  "[2002:7f00:1::]",
  "[fd00::1]",
  "[fd00:ec2::254]",
  "[fe80::1]",
]) {
  test(`refuses ${host}`, async () => {
    await assertRefused(fetchPublicUrl(`http://${host}:${canaryPort}/`));
    await assertRefused(fetchPublicUrl(`https://${host}/`, { redirect: "manual" }));
  });
}

test("refuses anything that is not http or https", async () => {
  for (const url of ["file:///etc/passwd", "ftp://example.com/", "data:text/html,hi"]) {
    await assertRefused(fetchPublicUrl(url));
  }
});

test("refuses a redirect from a public site to a private address", async () => {
  for (const host of ["127.0.0.1", "localhost", "[::ffff:127.0.0.1]"]) {
    const target = `http://${host}:${canaryPort}/`;
    // ::1 counts as public here, so "localhost" is refused because of its 127.0.0.1 address.
    await assertRefused(testFetch(`${siteUrl}/redirect?to=${encodeURIComponent(target)}`));
    const twoHops = `/redirect?to=${encodeURIComponent(target)}`;
    await assertRefused(testFetch(`${siteUrl}/redirect?to=${encodeURIComponent(twoHops)}`));
  }
});

test("follows a normal redirect and reports the final URL", async () => {
  const res = await testFetch(`${siteUrl}/redirect?to=/page`);
  assert.equal(res.status, 200);
  assert.equal(res.url, `${siteUrl}/page`);
  assert.equal(await res.text(), "hello");
});

test("redirect: manual returns the redirect itself", async () => {
  const res = await testFetch(`${siteUrl}/redirect?to=/page`, { redirect: "manual" });
  assert.equal(res.status, 302);
  assert.equal(res.headers.get("location"), "/page");
});

test("keeps headers, aborts and parse errors the same as normal fetch", async () => {
  await (await testFetch(siteUrl)).text();
  const guarded = lastHeaders;
  await (await fetch(siteUrl)).text();
  assert.deepEqual(guarded, lastHeaders);

  await (await testFetch(siteUrl, { headers: { "User-Agent": "EcomSEO" } })).text();
  assert.equal(lastHeaders["user-agent"], "EcomSEO");

  await assert.rejects(testFetch(siteUrl, { signal: AbortSignal.abort() }), { name: "AbortError" });

  const nativeError = await fetch("not a url").catch((e) => e);
  await assert.rejects(testFetch("not a url"), { name: nativeError.name, message: nativeError.message });
});

test("the link checker's own requests never reach a private address", async () => {
  for (const host of ["127.0.0.1", "localhost"]) {
    const url = `http://${host}:${canaryPort}/`;
    assert.equal(await fetchPage(url), null);
    assert.deepEqual(await checkLink(url), { state: "unchecked", status: 0 });
    assert.deepEqual(await sitemapUrls(url, Date.now() + 5000), []);
  }
  assert.equal(hits, 0, "the internal service was reached");
});

test("public addresses are allowed", () => {
  for (const ip of ["1.1.1.1", "76.76.21.21", "172.32.0.1", "100.128.0.1", "2606:4700:4700::1111", "2a00:1450:4001:81b::200e"]) {
    assert.equal(isBlockedAddress(ip), false, ip);
  }
});

test("live: normal sites work, a public redirect to a private address does not", { skip: !process.env.LIVE }, async () => {
  const res = await fetchPublicUrl("http://ecomseo.co/");
  assert.equal(res.status, 200);
  assert.equal(res.url, "https://ecomseo.co/");
  assert.match(await res.text(), /<html/i);

  assert.equal((await fetchPublicUrl("https://www.shopify.com/robots.txt")).status, 200);

  const page = await fetchPage("http://ecomseo.co/");
  assert.equal(page.status, 200);
  assert.equal(page.redirected, true);
  assert.equal((await checkLink("http://ecomseo.co/")).state, "redirect");
  assert.ok((await sitemapUrls("https://ecomseo.co", Date.now() + 20000)).length > 0);

  // A public hostname whose DNS record is 127.0.0.1.
  await assertRefused(fetchPublicUrl(`http://localtest.me:${canaryPort}/`));

  const target = encodeURIComponent(`http://127.0.0.1:${canaryPort}/`);
  const redirector = `https://postman-echo.com/redirect-to?url=${target}`;
  assert.equal((await fetchPublicUrl(redirector, { redirect: "manual" })).status, 302, "redirect service changed");
  await assertRefused(fetchPublicUrl(redirector));
});
