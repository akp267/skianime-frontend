"use client"

import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { useRef, useEffect, useState } from "react"
import Link from "next/link"

interface Anime {
  id: string
  title: string
  coverImage: string
}

export default function TrendingSection({ anime }: { anime: Anime[] }) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -400 : 400
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" })
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
        setCanScrollLeft(scrollLeft > 0)
        setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1)
      }
    }

    const scrollElement = scrollRef.current
    if (scrollElement) {
      scrollElement.addEventListener("scroll", handleScroll)
      handleScroll() // Initial check
    }

    return () => {
      if (scrollElement) {
        scrollElement.removeEventListener("scroll", handleScroll)
      }
    }
  }, [])

  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        <h3 className="text-2xl font-bold mb-6">Trending</h3>
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 ${
              !canScrollLeft ? "opacity-50 cursor-not-allowed" : ""
            }`}
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>

          <div ref={scrollRef} className="flex gap-4 overflow-x-auto scrollbar-hide snap-x">
            {anime.map((item, index) => (
              <Card key={item.id} className="flex-shrink-0 w-[200px] bg-gray-800/50 border-gray-700">
                <Link href={`/anime/${item.id}`}>
                  <CardContent className="p-0 relative">
                    <div className="absolute top-2 left-2 z-10">
                      <span className="bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded text-sm">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <Image
                      src={item.coverImage || "/placeholder.svg"}
                      alt={item.title}
                      width={200}
                      height={300}
                      className="object-cover aspect-[2/3] rounded-t-lg"
                    />
                    <div className="p-4">
                      <h4 className="font-medium line-clamp-2">{item.title}</h4>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 ${
              !canScrollRight ? "opacity-50 cursor-not-allowed" : ""
            }`}
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </section>
  )
}

