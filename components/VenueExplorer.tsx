"use client";

import { useMemo, useState } from "react";
import { EMPTY_FILTERS, filterVenues, hasActiveFilters, type VenueFilters } from "@/lib/filters";
import {
  AGE_GROUPS,
  AMENITY_LABELS,
  CATEGORY_LABELS,
  PRICE_LABELS,
  REGIONS,
  TRANSIT_MODES,
  type Amenity,
  type Category,
  type PriceLevel,
  type Venue,
} from "@/lib/venues";
import { VenueCard } from "./VenueCard";

type ArrayKey = "categories" | "ageGroups" | "regions" | "prices" | "amenities" | "transitModes";

const WALK_OPTIONS = [5, 10, 15];

function ChipGroup<T extends string>({
  legend,
  options,
  selected,
  onToggle,
}: {
  legend: string;
  options: { value: T; label: string }[];
  selected: T[];
  onToggle: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-base font-semibold text-stone-800 dark:text-stone-200">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const active = selected.includes(o.value);
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={active}
              onClick={() => onToggle(o.value)}
              className={`inline-flex min-h-11 items-center rounded-full border px-4 text-base transition ${
                active
                  ? "border-violet-600 bg-violet-600 text-white"
                  : "border-stone-300 bg-white text-stone-700 hover:border-violet-400 dark:border-stone-600 dark:bg-stone-900 dark:text-stone-300"
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function toOptions<T extends string>(labels: Record<T, string>) {
  return (Object.keys(labels) as T[]).map((value) => ({ value, label: labels[value] }));
}

export function VenueExplorer({ venues }: { venues: Venue[] }) {
  const [filters, setFilters] = useState<VenueFilters>(EMPTY_FILTERS);
  const [showFilters, setShowFilters] = useState(false);

  const results = useMemo(() => filterVenues(venues, filters), [venues, filters]);

  function toggle<K extends ArrayKey>(key: K, value: VenueFilters[K][number]) {
    setFilters((f) => {
      const list = f[key] as string[];
      const next = list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
      return { ...f, [key]: next };
    });
  }

  const filterPanel = (
    <div className="space-y-6">
      <div>
        <label htmlFor="venue-search" className="mb-2 block text-base font-semibold text-stone-800 dark:text-stone-200">
          Search
        </label>
        <input
          id="venue-search"
          type="search"
          value={filters.query}
          onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value }))}
          placeholder="Name, district…"
          className="min-h-11 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-base outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200 dark:border-stone-600 dark:bg-stone-900 dark:text-stone-100 dark:placeholder:text-stone-400 dark:focus:ring-violet-800"
        />
      </div>

      <ChipGroup<Category>
        legend="Type"
        options={toOptions(CATEGORY_LABELS)}
        selected={filters.categories}
        onToggle={(v) => toggle("categories", v)}
      />
      <ChipGroup
        legend="Age group"
        options={AGE_GROUPS.map((g) => ({ value: g.id, label: g.label }))}
        selected={filters.ageGroups}
        onToggle={(v) => toggle("ageGroups", v)}
      />
      <ChipGroup
        legend="Region"
        options={REGIONS.map((r) => ({ value: r, label: r }))}
        selected={filters.regions}
        onToggle={(v) => toggle("regions", v)}
      />
      <ChipGroup<PriceLevel>
        legend="Price"
        options={toOptions(PRICE_LABELS)}
        selected={filters.prices}
        onToggle={(v) => toggle("prices", v)}
      />
      <ChipGroup<Amenity>
        legend="Amenities (all must match)"
        options={toOptions(AMENITY_LABELS)}
        selected={filters.amenities}
        onToggle={(v) => toggle("amenities", v)}
      />

      <fieldset className="space-y-3">
        <legend className="mb-2 text-base font-semibold text-stone-800 dark:text-stone-200">MVV transit access</legend>
        <div className="flex flex-wrap gap-2">
          {TRANSIT_MODES.map((m) => {
            const active = filters.transitModes.includes(m);
            return (
              <button
                key={m}
                type="button"
                aria-pressed={active}
                onClick={() => toggle("transitModes", m)}
                className={`inline-flex min-h-11 items-center rounded-full border px-4 text-base transition ${
                  active
                    ? "border-violet-600 bg-violet-600 text-white"
                    : "border-stone-300 bg-white text-stone-700 hover:border-violet-400 dark:border-stone-600 dark:bg-stone-900 dark:text-stone-300"
                }`}
              >
                {m}
              </button>
            );
          })}
        </div>
        <label className="flex flex-wrap items-center gap-2 text-base text-stone-700 dark:text-stone-300">
          Max. walk from station
          <select
            value={filters.maxWalkMinutes ?? ""}
            onChange={(e) =>
              setFilters((f) => ({
                ...f,
                maxWalkMinutes: e.target.value === "" ? null : Number(e.target.value),
              }))
            }
            className="min-h-11 rounded-lg border border-stone-300 bg-white px-3 text-base dark:border-stone-600 dark:bg-stone-900 dark:text-stone-100"
          >
            <option value="">Any</option>
            {WALK_OPTIONS.map((m) => (
              <option key={m} value={m}>
                {m} min
              </option>
            ))}
          </select>
        </label>
      </fieldset>

      {hasActiveFilters(filters) && (
        <button
          type="button"
          onClick={() => setFilters(EMPTY_FILTERS)}
          className="min-h-11 text-base font-medium text-violet-700 dark:text-violet-300 underline-offset-2 hover:underline"
        >
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <section aria-labelledby="browse-heading" className="grid gap-8 lg:grid-cols-[18rem_1fr]">
      <aside>
        <button
          type="button"
          onClick={() => setShowFilters((s) => !s)}
          aria-expanded={showFilters}
          className="mb-4 min-h-11 w-full rounded-xl border border-stone-300 bg-white px-4 py-2 text-base font-semibold text-stone-800 dark:border-stone-600 dark:bg-stone-900 dark:text-stone-200 lg:hidden"
        >
          {showFilters ? "Hide filters" : "Show filters"}
        </button>
        <div className={`${showFilters ? "block" : "hidden"} lg:sticky lg:top-6 lg:block`}>{filterPanel}</div>
      </aside>

      <div>
        <div className="mb-4 flex items-baseline justify-between">
          <h2 id="browse-heading" className="text-xl font-semibold text-stone-900 dark:text-stone-50">
            Browse venues
          </h2>
          <p className="text-base text-stone-600 dark:text-stone-400" aria-live="polite">
            {results.length} of {venues.length}
          </p>
        </div>

        {results.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-stone-300 p-10 text-center text-stone-600 dark:border-stone-600 dark:text-stone-400">
            No venues match these filters.{" "}
            <button
              type="button"
              onClick={() => setFilters(EMPTY_FILTERS)}
              className="font-medium text-violet-700 dark:text-violet-300 hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((v) => (
              <VenueCard key={v.id} venue={v} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
