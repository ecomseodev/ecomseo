import { parseInlineLinks } from "@/lib/parseInlineLinks";
import { shopifyAuditGuides } from "@/data/shopifyAuditGuide";
import { Table } from "@/components/tools/EcommerceAuditGuide";

const h2 = "text-[26px] md:text-[32px] font-medium text-heading mb-4";
const p = "text-body leading-relaxed mb-4";

export default function ShopifyAuditGuide({ locale }: { locale: string }) {
  const g = shopifyAuditGuides[locale];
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
          <Table head={g.checksHead} rows={g.checks} />
          <p className={p}>{g.checksOutro}</p>
        </div>

        <div>
          <h2 className={h2}>{g.pagesTitle}</h2>
          <p className={p}>{g.pagesIntro}</p>
          <Table head={g.pagesHead} rows={g.pages} />
        </div>

        <div>
          <h2 className={h2}>{g.problemsTitle}</h2>
          <p className={p}>{g.problemsIntro}</p>
          <ol className="space-y-8 mt-8">
            {g.problems.map((s, i) => (
              <li key={s.title}>
                <h3 className="text-lg font-medium text-heading mb-2">{i + 1}. {s.title}</h3>
                {s.body.map((b, j) => <p key={j} className={p}>{parseInlineLinks(b)}</p>)}
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h2 className={h2}>{g.checklistTitle}</h2>
          <p className={p}>{g.checklistIntro}</p>
          <Table head={g.checklistHead} rows={g.checklist} />
          <p className={p}>{parseInlineLinks(g.checklistOutro)}</p>
        </div>

        <div>
          <h2 className={h2}>{g.limitTitle}</h2>
          {g.limitBody.map((b) => <p key={b} className={p}>{parseInlineLinks(b)}</p>)}
        </div>
      </div>
    </section>
  );
}
