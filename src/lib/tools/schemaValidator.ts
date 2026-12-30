import { scanHtml } from "./htmlScan";

/**
 * Structured data checks behind /tools/schema-validator.
 *
 * Required and recommended properties follow the tables in Google's structured
 * data documentation (read 29 December 2026). Types without a Google rich
 * result are reported as "unchecked" or "retired" rather than as valid.
 */
export type IssueCode =
  | "invalidJson" | "emptyBlock" | "missingContext" | "missingType"
  | "missingRequired" | "missingOneOf" | "merchantRequired" | "missingRecommended"
  | "badPrice" | "badDate" | "fewBreadcrumbs";

export interface SchemaIssue { code: IssueCode; field?: string }
export type ItemStatus = "error" | "warning" | "valid" | "unchecked" | "retired";

export interface SchemaItem {
  source: "JSON-LD" | "Microdata";
  block: number;
  /** Where the item sits, e.g. "Product > offers". */
  path: string;
  type: string;
  name?: string;
  fields: string[];
  errors: SchemaIssue[];
  warnings: SchemaIssue[];
  status: ItemStatus;
  docs?: string;
  /** Identical nested items, such as variants with the same gaps, share a card. */
  count: number;
}

export interface SchemaReport {
  items: SchemaItem[];
  blocks: number;
  rdfa: boolean;
  totals: { items: number; errors: number; warnings: number };
}

type Node = Record<string, unknown>;
interface Rule {
  required?: string[];
  oneOf?: string[];
  merchant?: string[];
  recommended?: string[];
  docs?: string;
  retired?: boolean;
}

/* "a|b" means either property is enough. */
const RULES: Record<string, Rule> = {
  Product: {
    required: ["name"],
    oneOf: ["offers", "review", "aggregateRating"],
    merchant: ["image", "offers"],
    recommended: ["description", "brand", "sku", "gtin|gtin8|gtin12|gtin13|gtin14|isbn|mpn", "aggregateRating", "review"],
    docs: "product",
  },
  ProductGroup: {
    required: ["name"],
    recommended: ["hasVariant", "productGroupID", "variesBy", "brand", "description", "url", "aggregateRating", "review"],
    docs: "product-variants",
  },
  Offer: {
    required: ["price|priceSpecification"],
    merchant: ["priceCurrency|priceSpecification"],
    recommended: ["availability", "itemCondition", "shippingDetails", "hasMerchantReturnPolicy"],
    docs: "merchant-listing",
  },
  AggregateOffer: { required: ["lowPrice", "priceCurrency"], recommended: ["highPrice", "offerCount"], docs: "product-snippet" },
  AggregateRating: { required: ["ratingValue", "ratingCount|reviewCount"], docs: "review-snippet" },
  Review: { required: ["author", "reviewRating"], recommended: ["datePublished"], docs: "review-snippet" },
  Article: { recommended: ["headline", "image", "author", "datePublished", "dateModified"], docs: "article" },
  Organization: { recommended: ["name", "url", "logo", "sameAs", "contactPoint", "address"], docs: "organization" },
  LocalBusiness: {
    required: ["name", "address"],
    recommended: ["telephone", "url", "openingHoursSpecification|openingHours", "geo", "priceRange"],
    docs: "local-business",
  },
  WebSite: { required: ["name", "url"], docs: "site-names" },
  BreadcrumbList: { required: ["itemListElement"], docs: "breadcrumb" },
  Event: {
    required: ["name", "startDate", "location"],
    recommended: ["endDate", "description", "image", "offers", "eventStatus", "organizer"],
    docs: "event",
  },
  Recipe: {
    required: ["name", "image"],
    recommended: ["author", "recipeIngredient", "recipeInstructions", "prepTime", "cookTime", "totalTime", "aggregateRating"],
    docs: "recipe",
  },
  VideoObject: {
    required: ["name", "thumbnailUrl", "uploadDate"],
    recommended: ["description", "contentUrl|embedUrl", "duration"],
    docs: "video",
  },
  SoftwareApplication: {
    required: ["name", "offers"],
    oneOf: ["aggregateRating", "review"],
    recommended: ["applicationCategory", "operatingSystem"],
    docs: "software-app",
  },
  FAQPage: { retired: true },
  HowTo: { retired: true },
};

const ALIAS: Record<string, string> = {
  BlogPosting: "Article", NewsArticle: "Article", TechArticle: "Article",
  OnlineStore: "Organization", OnlineBusiness: "Organization", Corporation: "Organization",
  Store: "LocalBusiness", ClothingStore: "LocalBusiness", ProfessionalService: "LocalBusiness",
  Restaurant: "LocalBusiness", JewelryStore: "LocalBusiness", FurnitureStore: "LocalBusiness",
  ElectronicsStore: "LocalBusiness", ShoeStore: "LocalBusiness", HomeGoodsStore: "LocalBusiness",
  SportingGoodsStore: "LocalBusiness", HealthAndBeautyBusiness: "LocalBusiness",
  EmployerAggregateRating: "AggregateRating",
  WebApplication: "SoftwareApplication", MobileApplication: "SoftwareApplication",
};

const DOCS = "https://developers.google.com/search/docs/appearance/";
const docUrl = (d?: string) =>
  d ? DOCS + (d === "site-names" ? d : `structured-data/${d}`) : undefined;

/* Children that get their own check, because Google has rules for them. */
const CHILD_PROPS = ["offers", "aggregateRating", "review", "hasVariant"];
/* Followed only when the item inside is a type we have rules for. */
const LINK_PROPS = ["mainEntity", "mainEntityOfPage", "breadcrumb", "itemListElement", "item", "itemOffered", "isVariantOf"];
const DATE_PROPS = ["datePublished", "dateModified", "uploadDate", "startDate", "endDate", "priceValidUntil"];
const ISO_DATE = /^\d{4}(-\d{2}(-\d{2}([T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?\s?(Z|[+-]\d{2}:?\d{2})?)?)?)?$/;
const MAX_ITEMS = 200;

const isNode = (v: unknown): v is Node => !!v && typeof v === "object" && !Array.isArray(v);
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : v === undefined || v === null ? [] : [v]);

function hasValue(v: unknown): boolean {
  if (v === undefined || v === null) return false;
  if (typeof v === "string") return v.trim() !== "";
  if (Array.isArray(v)) return v.some(hasValue);
  if (typeof v === "object") return Object.keys(v).length > 0;
  return true;
}
const has = (n: Node, spec: string) => spec.split("|").some((p) => hasValue(n[p]));
const label = (spec: string) => {
  const p = spec.split("|");
  return p[0] === "gtin" ? "gtin / mpn" : p.join(" / ");
};

function typesOf(n: Node): string[] {
  return list(n["@type"])
    .filter((t): t is string => typeof t === "string" && t.trim() !== "")
    .map((t) => t.replace(/^(https?:\/\/schema\.org\/|schema:)/i, ""));
}

/** {"@id": "..."} on its own points to another item and has nothing to check. */
const isReference = (n: Node) => Object.keys(n).every((k) => k === "@id" || k === "@type" || k === "url");

function checkBreadcrumb(n: Node, errors: SchemaIssue[], warnings: SchemaIssue[]) {
  const items = list(n.itemListElement).filter(isNode);
  if (!items.length) return;
  /* Normal on a homepage, so a warning and not an error. */
  if (items.length < 2) warnings.push({ code: "fewBreadcrumbs" });
  items.forEach((li, i) => {
    const at = `itemListElement[${i + 1}]`;
    const item = isNode(li.item) ? li.item : undefined;
    if (!hasValue(li.position)) errors.push({ code: "missingRequired", field: `${at}.position` });
    if (!hasValue(li.name) && !hasValue(item?.name)) errors.push({ code: "missingRequired", field: `${at}.name` });
    /* Google uses the page's own URL when the last item has none. */
    if (!hasValue(li.item) && i < items.length - 1) errors.push({ code: "missingRequired", field: `${at}.item` });
  });
}

function checkNode(
  n: Node, source: SchemaItem["source"], block: number, parent: string, prop: string,
  out: SchemaItem[], extraErrors: SchemaIssue[] = [], group?: Node,
) {
  if (out.length >= MAX_ITEMS) return;
  const types = typesOf(n);
  const errors: SchemaIssue[] = [...extraErrors];
  const warnings: SchemaIssue[] = [];
  const nested = parent !== "";
  if (!types.length) errors.push({ code: "missingType" });

  const rules = [...new Set(types.map((t) => (RULES[t] ? t : ALIAS[t])).filter(Boolean))];
  /* A type list such as ["Organization", "LocalBusiness"] gets every rule set once. */
  const seen = new Set<string>();
  const add = (to: SchemaIssue[], code: IssueCode, spec: string) => {
    if (seen.has(spec) || has(n, spec)) return;
    seen.add(spec);
    to.push({ code, field: label(spec) });
  };
  for (const r of rules) for (const f of RULES[r].required ?? []) add(errors, "missingRequired", f);
  for (const r of rules) {
    const one = RULES[r].oneOf;
    if (one && !one.some((f) => has(n, f))) {
      errors.push({ code: "missingOneOf", field: one.join(", ") });
      one.forEach((f) => seen.add(f));
    }
  }
  for (const r of rules) for (const f of RULES[r].merchant ?? []) add(warnings, "merchantRequired", f);
  for (const r of rules) for (const f of RULES[r].recommended ?? []) {
    /* Google lets a ProductGroup hold what its variants have in common, and
       the group already gets its own warning for these. */
    if (!(group && (has(group, f) || RULES.ProductGroup.recommended?.includes(f)))) add(warnings, "missingRecommended", f);
  }

  if (rules.includes("Review") || rules.includes("AggregateRating")) {
    if (!nested && !has(n, "itemReviewed")) errors.push({ code: "missingRequired", field: "itemReviewed" });
  }
  if (rules.includes("Review")) {
    const rating = list(n.reviewRating).find(isNode);
    if (rating && !hasValue(rating.ratingValue) && !rating["@id"]) {
      errors.push({ code: "missingRequired", field: "reviewRating.ratingValue" });
    }
  }
  if (rules.includes("BreadcrumbList")) checkBreadcrumb(n, errors, warnings);

  for (const f of ["price", "lowPrice", "highPrice"]) {
    if (typeof n[f] === "string" && hasValue(n[f]) && !/^\d+(\.\d+)?$/.test((n[f] as string).trim())) {
      errors.push({ code: "badPrice", field: f });
    }
  }
  for (const f of DATE_PROPS) {
    if (typeof n[f] === "string" && hasValue(n[f]) && !ISO_DATE.test((n[f] as string).trim())) {
      warnings.push({ code: "badDate", field: f });
    }
  }

  const type = types.join(", ") || "?";
  const path = nested ? `${parent} > ${prop}` : type;
  const checked = rules.filter((r) => !RULES[r].retired);
  let status: ItemStatus;
  if (errors.length) status = "error";
  else if (warnings.length) status = "warning";
  else if (checked.length) status = "valid";
  else if (rules.length) status = "retired";
  else status = "unchecked";

  const rawName = n.name ?? n.headline;
  const issueKey = JSON.stringify([errors, warnings]);
  const same = nested && out.find((x) =>
    x.source === source && x.block === block && x.path === path && x.type === type
    && JSON.stringify([x.errors, x.warnings]) === issueKey);
  if (same) {
    same.count++;
    same.name = undefined;
  } else out.push({
    source, block, path, type, count: 1,
    name: typeof rawName === "string" ? rawName.slice(0, 90) : undefined,
    fields: Object.keys(n).filter((k) => !k.startsWith("@")),
    errors, warnings, status, docs: docUrl(RULES[checked[0]]?.docs),
  });

  for (const p of CHILD_PROPS) {
    for (const child of list(n[p])) {
      if (isNode(child) && !isReference(child)) {
        checkNode(child, source, block, path, p, out, [], p === "hasVariant" ? n : undefined);
      }
    }
  }
  followLinks(n, source, block, path, out);
}

function followLinks(n: Node, source: SchemaItem["source"], block: number, path: string, out: SchemaItem[], depth = 0) {
  if (depth > 3) return;
  for (const p of LINK_PROPS) {
    for (const child of list(n[p])) {
      if (!isNode(child) || isReference(child)) continue;
      const known = typesOf(child).some((t) => { const r = RULES[t] ?? RULES[ALIAS[t]]; return r && !r.retired; });
      if (known) checkNode(child, source, block, path, p, out);
      else followLinks(child, source, block, path, out, depth + 1);
    }
  }
}

const contextOk = (c: unknown): boolean =>
  list(c).some((x) =>
    typeof x === "string" ? /schema\.org/i.test(x) : isNode(x) && Object.values(x).some((v) => typeof v === "string" && /schema\.org/i.test(v)),
  );

function checkJsonLd(raw: string, block: number, out: SchemaItem[]) {
  const broken = (code: IssueCode) =>
    out.push({ source: "JSON-LD", block, path: "?", type: "?", fields: [], count: 1, errors: [{ code }], warnings: [], status: "error" });
  const clean = raw.trim().replace(/^(<!--|\/\/\s*<!\[CDATA\[|<!\[CDATA\[)/, "").replace(/(-->|\/\/\s*\]\]>|\]\]>)$/, "").trim();
  if (!clean) return broken("emptyBlock");
  let data: unknown;
  try {
    data = JSON.parse(clean);
  } catch {
    return broken("invalidJson");
  }
  const roots = list(data).filter(isNode);
  if (!roots.length) return broken("emptyBlock");
  for (const root of roots) {
    const noContext: SchemaIssue[] = contextOk(root["@context"]) ? [] : [{ code: "missingContext" }];
    const graph = "@graph" in root ? list(root["@graph"]).filter(isNode) : null;
    if (graph) graph.forEach((n, i) => checkNode(n, "JSON-LD", block, "", "", out, i === 0 ? noContext : []));
    else checkNode(root, "JSON-LD", block, "", "", out, noContext);
  }
}

/** Reads itemscope / itemprop into the same shape as JSON-LD. */
function readPage(html: string): { jsonLd: string[]; micro: Node[]; rdfa: boolean } {
  const jsonLd: string[] = [];
  const micro: Node[] = [];
  let rdfa = false;
  const stack: { name: string; item?: Node; prop?: { target: Node; names: string[]; text: string } }[] = [];
  const current = () => {
    for (let i = stack.length - 1; i >= 0; i--) if (stack[i].item) return stack[i].item;
    return undefined;
  };
  const put = (target: Node, names: string[], value: unknown) => {
    for (const p of names) {
      const old = target[p];
      target[p] = old === undefined ? value : [...list(old), value];
    }
  };
  const pop = () => {
    const f = stack.pop();
    if (f?.prop) put(f.prop.target, f.prop.names, f.prop.text.replace(/\s+/g, " ").trim());
  };

  for (const tok of scanHtml(html)) {
    if (tok.kind === "text") {
      for (const f of stack) if (f.prop) f.prop.text += tok.text;
      continue;
    }
    if (tok.kind === "close") {
      let at = stack.length - 1;
      while (at >= 0 && stack[at].name !== tok.name) at--;
      if (at >= 0) while (stack.length > at) pop();
      continue;
    }
    const { name, attrs } = tok;
    if (name === "script") {
      if (/^application\/ld\+json/i.test((attrs.type ?? "").trim())) jsonLd.push(tok.raw ?? "");
      continue;
    }
    if (attrs.typeof && (/schema\.org/i.test(attrs.vocab ?? "") || /^schema:/i.test(attrs.typeof))) rdfa = true;
    if (attrs.vocab && /schema\.org/i.test(attrs.vocab)) rdfa = true;

    const props = (attrs.itemprop ?? "").split(/\s+/).filter(Boolean);
    const owner = current();
    const frame: (typeof stack)[number] = { name };
    if ("itemscope" in attrs) {
      const item: Node = {};
      const t = (attrs.itemtype ?? "").split(/\s+/).filter(Boolean);
      const isSchema = t.some((x) => /schema\.org/i.test(x));
      if (t.length) item["@type"] = t;
      if (props.length && owner) put(owner, props, item);
      else if (isSchema) micro.push(item);
      frame.item = item;
    } else if (props.length && owner) {
      const direct = attrs.content ?? attrs.datetime
        ?? (["a", "link", "area"].includes(name) ? attrs.href : undefined)
        ?? (["img", "source", "video", "audio", "iframe", "embed"].includes(name) ? attrs.src : undefined);
      if (direct !== undefined || tok.void) put(owner, props, direct ?? "");
      else frame.prop = { target: owner, names: props, text: "" };
    }
    if (!tok.void) stack.push(frame);
  }
  while (stack.length) pop();
  return { jsonLd, micro, rdfa };
}

/** Accepts a full page, a <script> snippet, or bare JSON-LD. */
export function validateSchema(input: string): SchemaReport {
  const items: SchemaItem[] = [];
  const text = input.trim();
  let blocks: string[];
  let micro: Node[] = [];
  let rdfa = false;
  if (/^[[{]/.test(text)) blocks = [text];
  else ({ jsonLd: blocks, micro, rdfa } = readPage(text));
  blocks.forEach((b, i) => checkJsonLd(b, i + 1, items));
  micro.forEach((n, i) => checkNode(n, "Microdata", i + 1, "", "", items));
  return {
    items,
    blocks: blocks.length + micro.length,
    rdfa,
    totals: {
      items: items.reduce((s, x) => s + x.count, 0),
      errors: items.reduce((s, x) => s + x.errors.length, 0),
      warnings: items.reduce((s, x) => s + x.warnings.length, 0),
    },
  };
}
