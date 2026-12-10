import { AiRecommender } from "@/components/AiRecommender";
import { VenueExplorer } from "@/components/VenueExplorer";
import { venues } from "@/lib/venues";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8">
        <p className="text-base font-semibold uppercase tracking-wide text-violet-700">PlayNest München</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          Find a place to play, whatever the weather
        </h1>
        <p className="mt-2 max-w-2xl text-stone-600">
          Indoor play areas, toddler play cafés, museums and Eltern-Kind-Zentren in and around Munich, with ages,
          prices, amenities and MVV connections at a glance.
        </p>
      </header>

      <div className="space-y-12">
        <AiRecommender />
        <VenueExplorer venues={venues} />
      </div>
    </div>
  );
}
