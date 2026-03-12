"use client"

import { useEffect, useRef, useState } from "react"
import Hls from "hls.js"
import { AlertCircle, Loader2 } from "lucide-react"
import { Button } from "./ui/button"

interface VideoPlayerProps {
  url: string
  title: string
  poster?: string
  fallbackUrl?: string
}

export default function VideoPlayer({ url, title, poster, fallbackUrl }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const initPlayer = async () => {
      try {
        setIsLoading(true)
        setError(null)

        if (Hls.isSupported()) {
          const hls = new Hls({
            maxLoadingDelay: 4,
            maxRetryCount: 3,
            debug: false,
          })

          hls.on(Hls.Events.ERROR, (event, data) => {
            if (data.fatal) {
              switch (data.type) {
                case Hls.ErrorTypes.NETWORK_ERROR:
                  hls.startLoad()
                  break
                case Hls.ErrorTypes.MEDIA_ERROR:
                  hls.recoverMediaError()
                  break
                default:
                  if (fallbackUrl) {
                    video.src = fallbackUrl
                  } else {
                    setError("Failed to load video")
                  }
                  break
              }
            }
          })

          hls.loadSource(url)
          hls.attachMedia(video)
        } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
          video.src = url
        }

        video.onloadedmetadata = () => setIsLoading(false)
        video.onerror = () => setError("Failed to load video")
      } catch (err) {
        setError("Failed to initialize video player")
        console.error("Video player error:", err)
      }
    }

    initPlayer()

    return () => {
      if (Hls.isSupported()) {
        const hls = new Hls()
        hls.destroy()
      }
    }
  }, [url, fallbackUrl])

  if (error) {
    return (
      <div className="aspect-video w-full bg-card flex flex-col items-center justify-center">
        <AlertCircle className="h-10 w-10 text-destructive mb-4" />
        <p className="text-muted-foreground mb-4">{error}</p>
        <Button onClick={() => window.location.reload()}>Retry</Button>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="aspect-video w-full bg-card flex items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin" />
      </div>
    )
  }

  return (
    <video ref={videoRef} className="aspect-video w-full" poster={poster} controls playsInline>
      Your browser does not support the video tag.
    </video>
  )
}

