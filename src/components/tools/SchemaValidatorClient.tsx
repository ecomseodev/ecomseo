"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ExportButtons from "./ExportButtons";
import { exportToPDF } from "@/lib/export-utils";
import type { SchemaValidatorTranslation } from "@/lib/i18n/translations/seoTools";
import type { FetchProblem, SchemaPdf, SchemaUi } from "@/lib/i18n/translations/linkAndSchemaTools";
import type { ItemStatus, SchemaIssue, SchemaItem, SchemaReport } from "@/lib/tools/schemaValidator";

const STATUS_STYLE: Record<ItemStatus, string> = {
  error: "bg-red-500/15 text-red-400 border-red-500/20",
  warning: "bg-yellow-500/15 text-yellow-400 border-yellow-500/20",
  valid: "bg-green-500/15 text-green-400 border-green-500/20",
  unchecked: "bg-white/5 text-body border-border",
  retired: "bg-white/5 text-body border-border",
};

const FIELD = "w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-body placeholder:text-white/20 focus:outline-none focus:border-accent/50 font-mono";

export default function SchemaValidatorClient({ t, ui, pdf }: { t: SchemaValidatorTranslation; ui: SchemaUi; pdf: SchemaPdf }) {
  const [mode, setMode] = useState<"url" | "code">("url");
  const [url, setUrl] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState<(SchemaReport & { checked: string; fromCode: boolean }) | null>(null);

  const text = (issue: SchemaIssue) => ui.issues[issue.code].replace("{f}", issue.field ?? "");

  const handleCheck = async () => {
    let body: { url: string } | { code: string };
    if (mode === "code") {
      if (!code.trim()) { setError(ui.errorCodeEmpty); return; }
      body = { code };
    } else {
      if (!url.trim()) { setError(t.errorEmpty); return; }
      let checkUrl = url.trim();
      if (!/^https?:\/\//i.test(checkUrl)) checkUrl = "https://" + checkUrl;
      try { new URL(checkUrl); } catch { setError(t.errorInvalid); return; }
      body = { url: checkUrl };
    }

    setError("");
    setLoading(true);
    setData(null);
    try {
      const res = await fetch("/api/schema-validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = await res.json();
      if (!res.ok) {
        const problem = result.error as FetchProblem;
        setError(problem === "input" || !ui.problems[problem]
          ? t.errorInvalid
          : ui.problems[problem].replace("{s}", String(result.httpStatus ?? "")));
        return;
      }
      setData({ ...result, checked: "url" in body ? result.finalUrl ?? body.url : ui.tabCode, fromCode: "code" in body });
    } catch {
      setError(t.errorFetch);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[900px] mx-auto space-y-6">
      {/* Input */}
      <div className="rounded-2xl border border-border bg-bg-card p-6 space-y-4 text-left">
        <div className="flex gap-1 p-1 rounded-xl bg-white/[0.03] border border-border max-w-fit">
          {(["url", "code"] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => { setMode(m); setError(""); }}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${mode === m ? "bg-accent text-white" : "text-body hover:text-heading"}`}
            >
              {m === "url" ? ui.tabUrl : ui.tabCode}
            </button>
          ))}
        </div>
        <label htmlFor="schema-input" className="block text-sm font-medium text-heading">
          {mode === "url" ? t.urlLabel : ui.codeLabel}
        </label>
        <div className={mode === "url" ? "flex flex-col sm:flex-row gap-3" : "space-y-3"}>
          {mode === "url" ? (
            <input
              id="schema-input"
              type="text"
              inputMode="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCheck()}
              placeholder={t.urlPlaceholder}
              className={FIELD}
            />
          ) : (
            <textarea
              id="schema-input"
              rows={9}
              spellCheck={false}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={ui.codePlaceholder}
              className={FIELD}
            />
          )}
          <button
            onClick={handleCheck}
            disabled={loading}
            className="shrink-0 px-8 py-3 rounded-xl bg-accent text-white text-sm font-medium hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? t.checkingButton : t.checkButton}
          </button>
        </div>
        {error && <p role="alert" className="text-red-400 text-sm">{error}</p>}
      </div>

      {/* Results */}
      <AnimatePresence>
        {data && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 text-left">
            {data.items.length > 0 && (
              <div className="flex justify-end">
                <ExportButtons
                  onExportPDF={() => exportToPDF({
                    title: pdf.title,
                    data: data.items.map((item) => ({
                      [pdf.source]: item.source,
                      [pdf.item]: item.path,
                      [pdf.type]: item.count > 1 ? `${item.type} x ${item.count}` : item.type,
                      [pdf.fields]: item.fields.join(", "),
                      [pdf.errors]: item.errors.map(text).join(" ") || pdf.none,
                      [pdf.warnings]: item.warnings.map(text).join(" ") || pdf.none,
                    })),
                    url: data.checked,
                  })}
                />
              </div>
            )}

            <div className="grid grid-cols-3 gap-3 md:gap-4">
              {([
                [data.totals.items, t.typesFound, "text-heading"],
                [data.totals.errors, t.errorsFound, data.totals.errors ? "text-red-400" : "text-green-400"],
                [data.totals.warnings, ui.warningsFound, data.totals.warnings ? "text-yellow-400" : "text-green-400"],
              ] as const).map(([n, label, color]) => (
                <div key={label} className="rounded-xl border border-border bg-bg-card p-4 text-center">
                  <div className={`text-2xl font-medium ${color}`}>{n}</div>
                  <div className="text-xs text-body mt-1">{label}</div>
                </div>
              ))}
            </div>

            {data.rdfa && <p className="text-sm text-body">{ui.rdfa}</p>}

            {data.items.length === 0 && (
              <div className="rounded-2xl border border-border bg-bg-card p-8 text-center">
                <p className="text-sm text-body">{data.fromCode ? ui.noneInCode : t.noSchemaFound}</p>
              </div>
            )}

            {(["JSON-LD", "Microdata"] as const).map((source) => {
              const items = data.items.filter((x) => x.source === source);
              if (!items.length) return null;
              return (
                <div key={source} className="space-y-4">
                  <h3 className="text-base font-medium text-heading">{source === "JSON-LD" ? t.jsonLdTitle : t.microdataTitle}</h3>
                  {items.map((item, i) => <ItemCard key={i} item={item} t={t} ui={ui} text={text} />)}
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ItemCard({ item, t, ui, text }: {
  item: SchemaItem; t: SchemaValidatorTranslation; ui: SchemaUi; text: (i: SchemaIssue) => string;
}) {
  const nested = item.path.includes(" > ");
  return (
    <div className={`rounded-2xl border border-border bg-bg-card p-5 space-y-4 ${nested ? "ml-4 md:ml-8" : ""}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="px-2.5 py-1 rounded-lg text-xs border font-medium bg-accent/10 text-accent border-accent/20">
          {item.type}{item.count > 1 && ` × ${item.count}`}
        </span>
        <span className={`px-2.5 py-1 rounded-lg text-xs border font-medium ${STATUS_STYLE[item.status]}`}>{ui.status[item.status]}</span>
        {item.docs && (
          <a href={item.docs} target="_blank" rel="noopener noreferrer" className="text-xs text-accent underline underline-offset-2 md:ml-auto">
            {ui.rules}
          </a>
        )}
      </div>
      {(nested || item.name) && (
        <p className="text-xs text-body break-words">
          {nested && <span className="font-mono">{item.path}</span>}
          {nested && item.name && " · "}
          {item.name}
        </p>
      )}
      {([["errors", t.errorsLabel, "text-red-400"], ["warnings", t.warningsLabel, "text-yellow-400"]] as const).map(([key, label, color]) =>
        item[key].length > 0 && (
          <div key={key}>
            <p className="text-xs text-body mb-2">{label} ({item[key].length})</p>
            <ul className={`space-y-1.5 text-xs list-disc pl-4 ${color}`}>
              {item[key].map((issue, i) => <li key={i} className="break-words">{text(issue)}</li>)}
            </ul>
          </div>
        ),
      )}
      {item.fields.length > 0 && (
        <details>
          <summary className="text-xs text-body cursor-pointer">{t.fieldsLabel} ({item.fields.length})</summary>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {item.fields.map((field) => (
              <span key={field} className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/5 text-body border border-border break-all">{field}</span>
            ))}
          </div>
        </details>
      )}
    </div>
  );
}
