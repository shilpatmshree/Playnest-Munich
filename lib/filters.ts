import {
  AGE_GROUPS,
  type Amenity,
  type Category,
  type PriceLevel,
  type Region,
  type TransitMode,
  type Venue,
} from "./venues";

export interface VenueFilters {
  query: string;
  categories: Category[];
  ageGroups: string[];
  regions: Region[];
  prices: PriceLevel[];
  amenities: Amenity[];
  transitModes: TransitMode[];
  /** Maximum walking minutes from the nearest matching station; null = any. */
  maxWalkMinutes: number | null;
}

export const EMPTY_FILTERS: VenueFilters = {
  query: "",
  categories: [],
  ageGroups: [],
  regions: [],
  prices: [],
  amenities: [],
  transitModes: [],
  maxWalkMinutes: null,
};

export function hasActiveFilters(f: VenueFilters): boolean {
  return (
    f.query.trim() !== "" ||
    f.categories.length > 0 ||
    f.ageGroups.length > 0 ||
    f.regions.length > 0 ||
    f.prices.length > 0 ||
    f.amenities.length > 0 ||
    f.transitModes.length > 0 ||
    f.maxWalkMinutes !== null
  );
}

function matchesAge(venue: Venue, groupIds: string[]): boolean {
  if (groupIds.length === 0) return true;
  // Venues without a verified age range can't be matched to an age group.
  if (venue.ageMin === undefined || venue.ageMax === undefined) return false;
  const { ageMin, ageMax } = venue;
  // A venue matches if its age range overlaps any selected group.
  return AGE_GROUPS.filter((g) => groupIds.includes(g.id)).some(
    (g) => ageMin <= g.max && ageMax >= g.min,
  );
}

function matchesTransit(
  venue: Venue,
  modes: TransitMode[],
  maxWalk: number | null,
): boolean {
  if (modes.length === 0 && maxWalk === null) return true;
  // At least one station must satisfy both the mode and walking-time limits.
  // Stops without a verified walking time don't count for the walking-time limit.
  return venue.transit.some(
    (t) =>
      (modes.length === 0 || modes.includes(t.mode)) &&
      (maxWalk === null || (t.walkMinutes !== undefined && t.walkMinutes <= maxWalk)),
  );
}

export function filterVenues(venues: Venue[], f: VenueFilters): Venue[] {
  const q = f.query.trim().toLowerCase();
  return venues.filter((v) => {
    if (q) {
      const haystack = [v.name, v.description, v.address, v.district, v.region]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (f.categories.length && !f.categories.includes(v.category)) return false;
    if (!matchesAge(v, f.ageGroups)) return false;
    if (f.regions.length && (v.region === undefined || !f.regions.includes(v.region))) return false;
    if (f.prices.length && (v.price === undefined || !f.prices.includes(v.price))) return false;
    if (!f.amenities.every((a) => v.amenities.includes(a))) return false;
    if (!matchesTransit(v, f.transitModes, f.maxWalkMinutes)) return false;
    return true;
  });
}
