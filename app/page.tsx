import HeroSection from "@/components/hero-section"
import TrendingSection from "@/components/trending-section"
import { getTopAnime } from "@/lib/api"

export default async function Home() {
  const trendingAnime = await getTopAnime(13) // Fetch 13 trending anime

  return (
    <main className="min-h-screen">
      <HeroSection anime={trendingAnime[0]} /> {/* Pass the first anime to HeroSection */}
      <TrendingSection anime={trendingAnime} />
    </main>
  )
}

