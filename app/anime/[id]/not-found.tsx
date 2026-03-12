import { Button } from "@/components/ui/button"
import { Home } from "lucide-react"
import Link from "next/link"

export default function AnimeNotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-4">
      <h1 className="text-2xl font-bold mb-4">Anime Not Found</h1>
      <p className="text-muted-foreground mb-8">The anime you're looking for doesn't exist or has been removed.</p>
      <Button asChild>
        <Link href="/browse">
          <Home className="mr-2 h-4 w-4" />
          Browse Anime
        </Link>
      </Button>
    </div>
  )
}

