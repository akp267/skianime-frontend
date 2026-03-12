"use client"

import { Input } from "@/components/ui/input"
import { useDebounce } from "@/hooks/use-debounce"
import { AlertCircle, Loader2, SearchIcon } from "lucide-react"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "./ui/button"

interface SearchResult {
  id: string
  title: string
  coverImage: string
}

export default function Search() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const debouncedQuery = useDebounce(query, 300)

  useEffect(() => {
    if (!debouncedQuery) {
      setResults([])
      setError(null)
      return
    }

    const searchAnime = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(debouncedQuery)}`)
        if (!res.ok) throw new Error("Failed to fetch results")

        const data = await res.json()
        setResults(data.results)
      } catch (err) {
        setError("Failed to load search results")
        console.error("Search error:", err)
      } finally {
        setIsLoading(false)
      }
    }

    searchAnime()
  }, [debouncedQuery])

  return (
    <div className="relative">
      <div className="relative">
        <Input
          type="search"
          placeholder="Search anime..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10"
        />
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
      </div>

      {(results.length > 0 || isLoading || error) && (
        <div className="absolute top-full mt-2 w-full bg-card border rounded-lg shadow-lg z-50">
          {isLoading && (
            <div className="p-4 text-center">
              <Loader2 className="h-6 w-6 animate-spin mx-auto" />
            </div>
          )}

          {error && (
            <div className="p-4 text-center">
              <AlertCircle className="h-6 w-6 text-destructive mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">{error}</p>
              <Button
                variant="ghost"
                size="sm"
                className="mt-2"
                onClick={() => {
                  setError(null)
                  setQuery(debouncedQuery)
                }}
              >
                Retry
              </Button>
            </div>
          )}

          {!isLoading && !error && results.length > 0 && (
            <div className="max-h-[400px] overflow-auto">
              {results.map((result) => (
                <Link
                  key={result.id}
                  href={`/anime/${result.id}`}
                  className="flex items-center gap-3 p-2 hover:bg-accent transition-colors"
                >
                  <img
                    src={result.coverImage || "/placeholder.svg"}
                    alt={result.title}
                    className="w-12 h-16 object-cover rounded"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = "/placeholder.svg"
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{result.title}</div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

