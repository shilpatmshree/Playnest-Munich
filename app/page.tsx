import { AiRecommender } from "@/components/AiRecommender";
import { ThemeToggle } from "@/components/ThemeToggle";
import { VenueExplorer } from "@/components/VenueExplorer";
import { venues } from "@/lib/venues";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8">
        <div className="flex items-center justify-between gap-3">
          <p className="text-lg font-semibold uppercase sm:text-xl tracking-wide text-violet-700 dark:text-violet-300">
            PlayNest München
          </p>
          <ThemeToggle />
        </div>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl dark:text-stone-50">
          Find a place to play, whatever the weather
        </h1>
        <p className="mt-2 max-w-2xl text-stone-600 dark:text-stone-300">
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
