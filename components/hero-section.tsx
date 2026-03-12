import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface Anime {
  id: string
  title: string
  description: string
  coverImage: string
  genres: string[]
}

export default function HeroSection({ anime }: { anime: Anime }) {
  return (
    <section className="relative h-[600px] flex items-center">
      <div className="absolute inset-0">
        <Image
          src={anime.coverImage || "/placeholder.svg"}
          alt={anime.title}
          fill
          className="object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a1927] to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <span className="text-pink-500 mb-2 block">#1 Trending</span>
          <h2 className="text-4xl font-bold mb-4">{anime.title}</h2>
          <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
            <span className="px-2 py-1 rounded bg-pink-500 text-white">HD</span>
            <span className="px-2 py-1 rounded bg-green-500 text-white">{anime.genres[0]}</span>
          </div>
          <p className="text-gray-300 mb-6">{anime.description}</p>
          <div className="flex gap-4">
            <Button asChild className="bg-pink-500 hover:bg-pink-600">
              <Link href={`/anime/${anime.id}`}>
                <Play className="h-4 w-4 mr-2" />
                Watch Now
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={`/anime/${anime.id}`}>Detail</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

