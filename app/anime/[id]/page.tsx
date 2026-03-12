import VideoPlayer from "@/components/video-player"
import { getAnimeDetails } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Heart, Share2 } from "lucide-react"
import EpisodeList from "@/components/episode-list"
import RelatedAnime from "@/components/related-anime"
import { notFound } from "next/navigation"

export default async function AnimePage({ params }: { params: { id: string } }) {
  const anime = await getAnimeDetails(params.id).catch(() => null)

  if (!anime) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-[1fr_300px] gap-8">
        <div className="space-y-6">
          {anime.episodes.length > 0 && (
            <VideoPlayer
              url={anime.episodes[0].videoUrl}
              title={anime.title}
              poster={anime.coverImage}
              fallbackUrl={anime.episodes[0].fallbackVideoUrl}
            />
          )}

          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">{anime.title}</h1>
            <div className="flex gap-2">
              <Button variant="outline" size="icon">
                <Heart className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="prose prose-invert max-w-none">
            <p>{anime.description}</p>
          </div>

          <EpisodeList episodes={anime.episodes} />
        </div>

        <aside className="space-y-6">
          <div className="rounded-lg border bg-card p-4">
            <h3 className="font-semibold mb-2">Information</h3>
            <dl className="space-y-2 text-sm">
              <div>
                <dt className="text-gray-400">Status</dt>
                <dd>{anime.status}</dd>
              </div>
              <div>
                <dt className="text-gray-400">Studios</dt>
                <dd>{anime.studios.join(", ")}</dd>
              </div>
              <div>
                <dt className="text-gray-400">Genres</dt>
                <dd>{anime.genres.join(", ")}</dd>
              </div>
            </dl>
          </div>

          <RelatedAnime animeId={params.id} />
        </aside>
      </div>
    </div>
  )
}

