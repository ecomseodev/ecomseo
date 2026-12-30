/*
 * Server-side fetch for URLs that come from a visitor, or from a page or sitemap
 * we crawled for one. It only connects to public internet addresses, so the free
 * tools cannot be used to reach the server itself, a private network or a cloud
 * metadata service.
 *
 * The check runs when a connection is opened, on the exact address being
 * connected to. That covers every redirect hop, and leaves no gap in which a
 * hostname can change its DNS answer between the check and the request.
 *
 * A refused URL fails like an unreachable site does (TypeError "fetch failed"),
 * so the routes answer with their normal "could not fetch" texts. The reason is
 * in `error.cause`.
 */
import { lookup as dnsLookup, type LookupAddress, type LookupOptions } from "node:dns";
import { BlockList, isIP } from "node:net";
import { Agent, buildConnector, fetch as undiciFetch } from "undici";

export class BlockedAddressError extends Error {
  code = "ERR_BLOCKED_ADDRESS";
  constructor(target: string) {
    super(`Refused to connect to a non-public address: ${target}`);
    this.name = "BlockedAddressError";
  }
}

/* Ranges that are not public internet hosts (IANA special-purpose registries). */
const blockedV4 = new BlockList();
for (const [net, prefix] of [
  ["0.0.0.0", 8], // this network
  ["10.0.0.0", 8], // private
  ["100.64.0.0", 10], // carrier-grade NAT
  ["127.0.0.0", 8], // loopback
  ["169.254.0.0", 16], // link-local, cloud metadata
  ["172.16.0.0", 12], // private
  ["192.0.0.0", 24], // protocol assignments
  ["192.0.2.0", 24], // documentation
  ["192.88.99.0", 24], // old 6to4 relay
  ["192.168.0.0", 16], // private
  ["198.18.0.0", 15], // benchmarking
  ["198.51.100.0", 24], // documentation
  ["203.0.113.0", 24], // documentation
  ["224.0.0.0", 4], // multicast
  ["240.0.0.0", 4], // reserved, broadcast
] as const) {
  blockedV4.addSubnet(net, prefix, "ipv4");
}

/* Only 2000::/3 is public IPv6. Everything outside it is refused: loopback,
   unique-local, link-local, multicast, and IPv4 addresses wrapped in IPv6. */
const publicV6 = new BlockList();
publicV6.addSubnet("2000::", 3, "ipv6");
const blockedV6 = new BlockList();
for (const [net, prefix] of [
  ["2001::", 23], // protocol assignments, Teredo
  ["2001:db8::", 32], // documentation
  ["2002::", 16], // 6to4, wraps an IPv4 address
  ["3fff::", 20], // documentation
] as const) {
  blockedV6.addSubnet(net, prefix, "ipv6");
}

/** True for any IP address that is not a public internet address. */
export function isBlockedAddress(address: string): boolean {
  const ip = address.replace(/^\[|\]$/g, "").replace(/%.*$/, "");
  switch (isIP(ip)) {
    case 4:
      return blockedV4.check(ip, "ipv4");
    case 6:
      return !publicV6.check(ip, "ipv6") || blockedV6.check(ip, "ipv6");
    default:
      return true;
  }
}

type LookupCallback = (
  err: NodeJS.ErrnoException | null,
  address: string | LookupAddress[],
  family?: number,
) => void;

/** Builds the guarded fetch. The parameter exists for the tests; use `fetchPublicUrl`. */
export function createGuardedFetch(isBlocked: (address: string) => boolean = isBlockedAddress) {
  const guardedLookup = (hostname: string, options: LookupOptions, callback: LookupCallback) => {
    dnsLookup(hostname, { ...options, all: true }, (err, addresses) => {
      if (err) return callback(err, []);
      if (addresses.length === 0 || addresses.some((a) => isBlocked(a.address))) {
        return callback(new BlockedAddressError(hostname), []);
      }
      if (options.all) return callback(null, addresses);
      callback(null, addresses[0].address, addresses[0].family);
    });
  };

  const connect = buildConnector({ lookup: guardedLookup as never });

  const dispatcher = new Agent({
    connect(options, callback) {
      // Node skips the DNS lookup for IP addresses, so check those here.
      const host = options.hostname.replace(/^\[|\]$/g, "");
      if (isIP(host) && isBlocked(host)) {
        callback(new BlockedAddressError(host), null);
        return;
      }
      connect(options, callback);
    },
  });

  return async function guardedFetch(url: string | URL, init: RequestInit = {}): Promise<Response> {
    // A malformed URL is left to fetch, which has its own error text for that.
    const protocol = URL.canParse(url) ? new URL(url).protocol : null;
    if (protocol && protocol !== "http:" && protocol !== "https:") {
      throw new TypeError("fetch failed", { cause: new BlockedAddressError(protocol) });
    }
    const headers = new Headers(init.headers);
    // Same default as Node's own fetch; the undici package would send "undici".
    if (!headers.has("user-agent")) headers.set("user-agent", "node");

    const response = await undiciFetch(url, {
      ...(init as object),
      headers: [...headers],
      dispatcher,
    });
    return response as unknown as Response;
  };
}

/** Drop-in replacement for `fetch` for any URL we did not write ourselves. */
export const fetchPublicUrl = createGuardedFetch();
