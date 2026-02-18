import { ScrambleText } from "@/components/scramble-text"
import { MapPin, Building2 } from "lucide-react"

export function Header() {
  return (
    <header className="mb-16 space-y-4 animate-on-scroll">
      <h1 className="text-4xl font-bold mb-4 text-white">
        <span className="inline-block">
          <ScrambleText text="Prakhar Gupta" />
        </span>
      </h1>
      <div className="flex flex-col gap-2 text-gray-400">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          chennai, india
        </div>
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4" />
          building my own startup
        </div>
      </div>
      <h2 className="text-2xl font-bold mt-6 mb-3"><span className="text-cyan-400">✦</span> about me</h2>
      <p className="leading-relaxed">
        i&apos;m a cs undergrad who enjoys creating things with code and exploring
        how systems work beneath the surface. i&apos;m drawn to deep technical
        ideas, minimal tools, and learning by building, and when i&apos;m offline,
        i&apos;m usually playing badminton or watching a good film.
      </p>
    </header>
  )
}
