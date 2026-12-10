"use client";

import { useState } from "react";
import { getVenueById } from "@/lib/venues";
import { VenueCard } from "./VenueCard";

interface Recommendation {
  venueId: string;
  reason: string;
}

interface RecommendResult {
  summary: string;
  recommendations: Recommendation[];
}

const EXAMPLES = [
  "Rainy Sunday with a 2-year-old, we live in Schwabing and have no car",
  "Free place for a baby group near an U-Bahn station",
  "Our 5-year-old loves trains and dinosaurs",
];

export function AiRecommender() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<RecommendResult | null>(null);

  async function ask(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: trimmed }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !Array.isArray(data.recommendations)) {
        setError(
          data.error ?? "Ask PlayNest couldn't answer just now. Please ask again in a moment, or browse the venues below.",
        );
      } else {
        setResult(data as RecommendResult);
      }
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section aria-labelledby="ai-heading" className="rounded-3xl bg-gradient-to-br from-violet-100 to-amber-50 dark:from-violet-950 dark:to-stone-900 p-4 sm:p-8">
      <h2 id="ai-heading" className="text-xl font-semibold text-stone-900 dark:text-stone-50">
        Ask PlayNest ✨
      </h2>
      <p className="mt-1 text-base text-stone-600 dark:text-stone-300">
        Describe your day, your child and where you are – Claude suggests places that fit.
      </p>

      <form
        className="mt-4 flex flex-col gap-3 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          ask(query);
        }}
      >
        <label htmlFor="ai-query" className="sr-only">
          What are you looking for?
        </label>
        <input
          id="ai-query"
          type="text"
          enterKeyHint="search"
          autoComplete="off"
          value={query}
          maxLength={500}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. Somewhere warm for a 1-year-old in Neuhausen, reachable by tram"
          className="min-h-12 flex-1 rounded-xl border border-stone-300 bg-white px-4 py-3 text-base text-stone-900 shadow-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200 dark:border-stone-600 dark:bg-stone-900 dark:text-stone-100 dark:placeholder:text-stone-400 dark:focus:ring-violet-800"
        />
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="min-h-12 rounded-xl bg-violet-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Thinking…" : "Get ideas"}
        </button>
      </form>

      <div className="mt-3 flex flex-wrap gap-2">
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            type="button"
            onClick={() => {
              setQuery(ex);
              ask(ex);
            }}
            disabled={loading}
            className="min-h-11 rounded-2xl border border-violet-200 bg-white/70 px-4 py-2 text-left text-base text-violet-800 transition hover:bg-white dark:border-violet-800 dark:bg-stone-900/60 dark:text-violet-200 dark:hover:bg-stone-900 disabled:opacity-50"
          >
            {ex}
          </button>
        ))}
      </div>

      <div aria-live="polite">
        {error && <p className="mt-4 rounded-lg bg-red-50 p-3 text-base text-red-800 dark:bg-red-950 dark:text-red-200">{error}</p>}

        {result && (
          <div className="mt-6">
            <p className="text-stone-800 dark:text-stone-200">{result.summary}</p>
            {result.recommendations.length > 0 && (
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {result.recommendations.map((r, i) => {
                  const venue = getVenueById(r.venueId);
                  return venue ? <VenueCard key={r.venueId} venue={venue} reason={r.reason} rank={i + 1} /> : null;
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
