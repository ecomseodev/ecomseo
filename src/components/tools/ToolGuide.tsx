import { parseInlineLinks } from "@/lib/parseInlineLinks";
import { Table } from "@/components/tools/EcommerceAuditGuide";
import type { GuideSection } from "@/data/linkAndSchemaGuides";

const p = "text-body leading-relaxed mb-4";

/** Long-form guide below a free tool. Renders nothing when a language has none. */
export default function ToolGuide({ sections }: { sections?: GuideSection[] }) {
  if (!sections) return null;
  return (
    <section className="px-5 md:px-16 py-20 border-t border-border">
      <div className="max-w-[760px] mx-auto space-y-14">
        {sections.map((s) => (
          <div key={s.title}>
            <h2 className="text-[26px] md:text-[32px] font-medium text-heading mb-4">{s.title}</h2>
            {s.body.map((b) => <p key={b} className={p}>{parseInlineLinks(b)}</p>)}
            {s.table && <Table head={s.table.head} rows={s.table.rows} />}
            {s.steps && (
              <ol className="space-y-8 mt-8">
                {s.steps.map((x, i) => (
                  <li key={x.title}>
                    <h3 className="text-lg font-medium text-heading mb-2">{i + 1}. {x.title}</h3>
                    <p className={p}>{parseInlineLinks(x.body)}</p>
                  </li>
                ))}
              </ol>
            )}
            {s.code && (
              <pre tabIndex={0} className="overflow-x-auto rounded-xl border border-border bg-bg-card p-5 my-6 text-xs leading-relaxed text-body-strong">
                <code>{s.code}</code>
              </pre>
            )}
            {s.after?.map((b) => <p key={b} className={p}>{parseInlineLinks(b)}</p>)}
          </div>
        ))}
      </div>
    </section>
  );
}
