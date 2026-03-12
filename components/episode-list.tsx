"use client"

import { Card } from "@/components/ui/card"
import { Play } from "lucide-react"
import Link from "next/link"

interface Episode {
  id: string
  number: number
  title: string
  thumbnail: string
}

export default function EpisodeList({ episodes }: { episodes: Episode[] }) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Episodes</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {episodes.map((episode) => (
          <Link key={episode.id} href={`/watch/${episode.id}`}>
            <Card className="group relative overflow-hidden">
              <div className="aspect-video relative">
                <img
                  src={episode.thumbnail || "/placeholder.svg"}
                  alt={`Episode ${episode.number}`}
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Play className="w-12 h-12 text-white" />
                </div>
              </div>
              <div className="p-2">
                <div className="font-medium">Episode {episode.number}</div>
                <div className="text-sm text-gray-400 truncate">{episode.title}</div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}

