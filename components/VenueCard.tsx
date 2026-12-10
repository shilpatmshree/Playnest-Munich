import {
  AMENITY_LABELS,
  CATEGORY_LABELS,
  PRICE_LABELS,
  googleMapsUrl,
  transitDirectionsUrl,
  type Category,
  type TransitMode,
  type Venue,
} from "@/lib/venues";

const CATEGORY_STYLES: Record<Category, string> = {
  "indoor-play": "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-200",
  "play-cafe": "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200",
  museum: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200",
  ekiz: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200",
};

// Colours roughly follow MVV conventions: U-Bahn blue, S-Bahn green, tram red, bus teal.
const TRANSIT_STYLES: Record<TransitMode, string> = {
  "U-Bahn": "bg-blue-700 text-white",
  "S-Bahn": "bg-green-700 text-white",
  Tram: "bg-red-700 text-white",
  Bus: "bg-teal-700 text-white",
};

const TRANSIT_SHORT: Record<TransitMode, string> = {
  "U-Bahn": "U",
  "S-Bahn": "S",
  Tram: "Tram",
  Bus: "Bus",
};

function formatAges(v: Venue): string | null {
  if (v.ageMin === undefined || v.ageMax === undefined) return null;
  if (v.ageMax >= 99) return `${v.ageMin}+ years`;
  return `${v.ageMin}–${v.ageMax} years`;
}

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const LINK_BUTTON =
  "inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-white px-4 py-2 text-base font-medium text-stone-800 transition hover:border-violet-400 hover:text-violet-800 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-100 dark:hover:text-violet-200";

export function VenueCard({
  venue,
  reason,
  rank,
}: {
  venue: Venue;
  reason?: string;
  rank?: number;
}) {
  const ages = formatAges(venue);

  return (
    <article className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-4 dark:border-stone-700 dark:bg-stone-900 shadow-sm sm:p-5">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {rank !== undefined && (
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-violet-600 text-sm font-bold text-white">
            {rank}
          </span>
        )}
        <span className={`rounded-full px-3 py-1 text-sm font-medium ${CATEGORY_STYLES[venue.category]}`}>
          {CATEGORY_LABELS[venue.category]}
        </span>
      </div>

      <h3 className="text-xl font-semibold leading-snug text-stone-900 dark:text-stone-50">
        <a
          href={venue.website}
          target="_blank"
          rel="noopener noreferrer"
          className="-my-1 inline-flex min-h-11 items-center py-1 underline-offset-2 hover:underline"
        >
          {venue.name}
        </a>
      </h3>
      <p className="mt-1 text-base text-stone-600 dark:text-stone-300">{venue.address}</p>

      {reason && (
        <p className="mt-3 rounded-lg bg-violet-50 p-3 text-base text-violet-900 dark:bg-violet-950 dark:text-violet-100">
          <span className="font-semibold">Why: </span>
          {reason}
        </p>
      )}

      <p className="mt-3 text-base text-stone-700 dark:text-stone-300">{venue.description}</p>

      <dl className="mt-4 space-y-2 text-base">
        {ages && (
          <div className="flex flex-col sm:flex-row sm:gap-2">
            <dt className="text-sm font-medium text-stone-500 dark:text-stone-400 sm:w-20 sm:shrink-0 sm:text-base sm:font-normal">Ages</dt>
            <dd className="text-stone-900 dark:text-stone-100">
              {ages}
              {venue.ageNote && <span className="block text-sm text-stone-600 dark:text-stone-400">{venue.ageNote}</span>}
            </dd>
          </div>
        )}
        {(venue.price || venue.priceNote) && (
          <div className="flex flex-col sm:flex-row sm:gap-2">
            <dt className="text-sm font-medium text-stone-500 dark:text-stone-400 sm:w-20 sm:shrink-0 sm:text-base sm:font-normal">Price</dt>
            <dd className="text-stone-900 dark:text-stone-100">
              {venue.price && <span className="font-medium">{PRICE_LABELS[venue.price]}</span>}
              {venue.priceNote && <span className="block text-sm text-stone-600 dark:text-stone-400">{venue.priceNote}</span>}
            </dd>
          </div>
        )}
        {venue.openingHours && (
          <div className="flex flex-col sm:flex-row sm:gap-2">
            <dt className="text-sm font-medium text-stone-500 dark:text-stone-400 sm:w-20 sm:shrink-0 sm:text-base sm:font-normal">Opening</dt>
            <dd className="text-stone-900 dark:text-stone-100">{venue.openingHours}</dd>
          </div>
        )}
      </dl>

      {venue.transit.length > 0 && (
        <div className="mt-4">
          <h4 className="text-base font-semibold text-stone-800 dark:text-stone-200">Getting there by MVV</h4>
          <ul className="mt-1.5 space-y-1.5" aria-label="MVV public transport stops">
            {venue.transit.map((t) => (
              <li key={`${t.mode}-${t.station}`} className="flex items-start gap-2 text-base text-stone-700 dark:text-stone-300">
                <span className={`mt-0.5 shrink-0 rounded px-1.5 py-0.5 text-sm font-bold ${TRANSIT_STYLES[t.mode]}`}>
                  {TRANSIT_SHORT[t.mode]}
                </span>
                <span>
                  {t.station} <span className="text-stone-500 dark:text-stone-400">({t.lines.join(", ")})</span>
                  {t.walkMinutes !== undefined && <> · {t.walkMinutes} min walk</>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <a href={googleMapsUrl(venue)} target="_blank" rel="noopener noreferrer" className={LINK_BUTTON}>
          📍 Google Maps
        </a>
        <a href={transitDirectionsUrl(venue)} target="_blank" rel="noopener noreferrer" className={LINK_BUTTON}>
          🚆 Plan trip by public transport
        </a>
      </div>

      {venue.amenities.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Amenities">
          {venue.amenities.map((a) => (
            <li key={a} className="rounded-md bg-stone-100 px-2.5 py-1 text-sm text-stone-700 dark:bg-stone-800 dark:text-stone-300">
              {AMENITY_LABELS[a]}
            </li>
          ))}
        </ul>
      )}

      <details className="group mt-auto pt-4 text-sm text-stone-600 dark:text-stone-400">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-lg px-1 hover:text-stone-900 dark:hover:text-stone-100">
          <span>
            Checked {formatDate(venue.lastChecked)} · {venue.sources.length} sources
          </span>
          <span aria-hidden className="transition group-open:rotate-180">▾</span>
        </summary>
        <ul className="mt-1 divide-y divide-stone-100 dark:divide-stone-800">
          {venue.sources.map((s) => (
            <li key={s.url}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center px-1 underline underline-offset-2 hover:text-stone-900 dark:hover:text-stone-100"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </article>
  );
}
