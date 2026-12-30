/**
 * Small HTML tag scanner shared by the schema validator and the internal link
 * checker. It reads quoted attributes correctly, treats script and style as
 * raw text, and skips comments, which regular expressions on full pages get
 * wrong. It reads the HTML as served; it does not run JavaScript.
 */
export type HtmlToken =
  | { kind: "open"; name: string; attrs: Record<string, string>; void: boolean; raw?: string }
  | { kind: "close"; name: string }
  | { kind: "text"; text: string };

const VOID = new Set([
  "area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr",
]);
const RAW = new Set(["script", "style", "textarea", "title", "noscript", "template"]);

const ENTITIES: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—",
  rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", hellip: "…", copy: "©", raquo: "»", laquo: "«",
};

export function decodeEntities(s: string): string {
  if (!s.includes("&")) return s;
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (all, code: string) => {
    if (code[0] === "#") {
      const n = /^#x/i.test(code) ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : all;
    }
    return ENTITIES[code.toLowerCase()] ?? all;
  });
}

const ATTR = /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;

function parseAttrs(src: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of src.matchAll(ATTR)) {
    const key = m[1].toLowerCase();
    if (!(key in out)) out[key] = decodeEntities(m[2] ?? m[3] ?? m[4] ?? "");
  }
  return out;
}

/** Index of the ">" that ends the tag starting at `from`, ignoring quoted ones. */
function tagEnd(html: string, from: number): number {
  let quote = "";
  for (let i = from; i < html.length; i++) {
    const c = html[i];
    if (quote) {
      if (c === quote) quote = "";
    } else if ((c === '"' || c === "'") && /[=\s]/.test(html[i - 1] ?? "")) {
      quote = c;
    } else if (c === ">") {
      return i;
    }
  }
  return -1;
}

export function* scanHtml(html: string): Generator<HtmlToken> {
  let i = 0;
  while (i < html.length) {
    const lt = html.indexOf("<", i);
    if (lt === -1) {
      yield { kind: "text", text: decodeEntities(html.slice(i)) };
      return;
    }
    if (lt > i) yield { kind: "text", text: decodeEntities(html.slice(i, lt)) };

    if (html.startsWith("<!--", lt)) {
      const end = html.indexOf("-->", lt + 4);
      if (end === -1) return;
      i = end + 3;
      continue;
    }
    const next = html[lt + 1] ?? "";
    if (next === "!" || next === "?") {
      const end = html.indexOf(">", lt);
      if (end === -1) return;
      i = end + 1;
      continue;
    }
    if (next === "/") {
      const end = html.indexOf(">", lt);
      if (end === -1) return;
      const name = html.slice(lt + 2, end).toLowerCase().trim().split(/\s/)[0];
      if (name) yield { kind: "close", name };
      i = end + 1;
      continue;
    }
    if (!/[a-z]/i.test(next)) {
      yield { kind: "text", text: "<" };
      i = lt + 1;
      continue;
    }
    const end = tagEnd(html, lt + 1);
    if (end === -1) return;
    const body = html.slice(lt + 1, end);
    const name = (body.match(/^[^\s/>]+/)?.[0] ?? "").toLowerCase();
    const attrs = parseAttrs(body.slice(name.length));
    const isVoid = VOID.has(name) || (body.endsWith("/") && !["a", "div", "span", "p"].includes(name));
    i = end + 1;

    if (RAW.has(name) && !isVoid) {
      /* Searched in the original text: lowercasing can change its length. */
      const closeTag = new RegExp(`</${name}`, "gi");
      closeTag.lastIndex = i;
      const close = closeTag.exec(html)?.index ?? -1;
      const rawEnd = close === -1 ? html.length : close;
      yield { kind: "open", name, attrs, void: true, raw: html.slice(i, rawEnd) };
      const gt = close === -1 ? -1 : html.indexOf(">", close);
      i = gt === -1 ? html.length : gt + 1;
      continue;
    }
    yield { kind: "open", name, attrs, void: isVoid };
  }
}
