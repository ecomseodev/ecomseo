import { parseInlineLinks } from "@/lib/parseInlineLinks";
import { auditGuides } from "@/data/ecommerceAuditGuide";

const h2 = "text-[26px] md:text-[32px] font-medium text-heading mb-4";
const p = "text-body leading-relaxed mb-4";
const th = "text-left text-xs font-medium text-heading p-4 border-b border-border align-bottom";
const td = "text-sm text-body p-4 border-b border-border align-top";

export function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-bg-card my-6">
      <table className="w-full min-w-[560px] border-collapse">
        <thead>
          <tr>{head.map((h) => <th key={h} scope="col" className={th}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              {r.map((c, i) => (
                <td key={i} className={i === 0 ? `${td} text-heading font-medium` : td}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function EcommerceAuditGuide({ locale }: { locale: string }) {
  const g = auditGuides[locale];
  if (!g) return null;

  return (
    <section className="px-5 md:px-16 py-20 border-t border-border">
      <div className="max-w-[760px] mx-auto space-y-14">
        <div>
          <h2 className={h2}>{g.whatTitle}</h2>
          {g.whatBody.map((b) => <p key={b} className={p}>{b}</p>)}
        </div>

        <div>
          <h2 className={h2}>{g.checksTitle}</h2>
          <p className={p}>{g.checksIntro}</p>
          <Table head={g.checksHead} rows={g.checks.map((c) => [c.area, c.checks, c.why])} />
          <p className={p}>{g.checksOutro}</p>
        </div>

        <div>
          <h2 className={h2}>{g.pagesTitle}</h2>
          <p className={p}>{g.pagesIntro}</p>
          <Table head={g.pagesHead} rows={g.pages.map((r) => [r.page, r.look])} />
          <p className={p}>{g.pagesOutro}</p>
        </div>

        <div>
          <h2 className={h2}>{g.stepsTitle}</h2>
          <p className={p}>{g.stepsIntro}</p>
          <ol className="space-y-8 mt-8">
            {g.steps.map((s, i) => (
              <li key={s.title}>
                <h3 className="text-lg font-medium text-heading mb-2">{i + 1}. {s.title}</h3>
                {s.body.map((b, j) => <p key={j} className={p}>{parseInlineLinks(b)}</p>)}
              </li>
            ))}
          </ol>
          <p className={p}>{parseInlineLinks(g.stepsOutro)}</p>
        </div>

        <div>
          <h2 className={h2}>{g.fixTitle}</h2>
          <p className={p}>{g.fixIntro}</p>
          <Table head={g.fixHead} rows={g.priorities.map((r) => [r.order, r.fix, r.example])} />
        </div>

        <div>
          <h2 className={h2}>{g.limitTitle}</h2>
          {g.limitBody.map((b) => <p key={b} className={p}>{parseInlineLinks(b)}</p>)}
        </div>
      </div>
    </section>
  );
}
