"use client";

import { useState } from "react";
import LocaleLink from "@/components/ui/LocaleLink";

const rules = [
  [/\b(sign in|log ?in|official site|order tracking|track my order)\b/i, "Navigational", "Destination page", "Link directly to the account, tracking page or official site the visitor wants."],
  [/\b(how much|prices?|costs?)\b/i, "Commercial", "Pricing or collection page", "Show prices and what each option includes. For one exact model, show its price on the product page."],
  [/\b(how (to|do|can|should)|what is|why|tutorial|instructions|care guide)\b/i, "Informational", "How-to guide or explainer", "Answer the question first. Add steps or examples before recommending products."],
  [/\b(best|top|vs\.?|versus|reviews?|compare|comparison|alternatives?)\b/i, "Commercial", "Comparison guide", "Compare options by use case, price and trade-offs. If stores dominate the results, add those comparisons to a collection."],
  [/\b(buy|shop|order|for sale|in stock|where to buy)\b/i, "Transactional", "Collection or product page", "Use a collection with filters for a range. For one specific model, show variants, availability and a buy button on its product page."],
] as const;

export function suggest(query: string) {
  for (const [pattern, intent, page, advice] of rules) {
    const clue = query.match(pattern)?.[0];
    if (clue) return { clue, intent, page, advice };
  }
  return { clue: "", intent: "Unclear", page: "Check the search results", advice: "No clear intent words found. A broad product name may suit a collection. An exact model may need a product page." };
}

export default function IntentForm() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<ReturnType<typeof suggest> | null>(null);
  return (
    <form className="space-y-4" onSubmit={event => {
      event.preventDefault();
      setResult(suggest(query.trim().replace(/\s+/g, " ")));
    }}>
      <label htmlFor="intent-query" className="block text-heading">Enter an English search query</label>
      <div className="flex flex-col sm:flex-row gap-3">
        <input id="intent-query" required pattern=".*\S.*" maxLength={240} value={query}
          onChange={event => { setQuery(event.target.value); setResult(null); }}
          placeholder="e.g. best travel mugs" className="min-w-0 flex-1 p-3 rounded-xl bg-bg border border-border text-heading" />
        <button className="px-5 py-3 rounded-xl bg-accent text-white font-medium">Analyze Intent</button>
      </div>
      <div className="rounded-xl bg-bg border border-border p-5 space-y-2 text-body" aria-live="polite" aria-atomic="true">
        {result ? <>
          <p>{result.intent}{result.clue && <> · Matched “{result.clue}”</>}</p>
          <strong className="block text-heading">{result.page}</strong>
          <p>{result.advice}</p>
          <p>Search the phrase in your target market. Check which page types appear before creating a new URL.</p>
        </> : <p>Try “best travel mugs”, then “buy travel mugs”. See how one word changes the page recommendation.</p>}
      </div>
      <p className="text-sm text-body">Uses wording only. No live search data. <LocaleLink className="underline" href="/keyword-research">See a keyword mapping example</LocaleLink></p>
    </form>
  );
}
