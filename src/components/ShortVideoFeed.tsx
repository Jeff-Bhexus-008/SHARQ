import { Heart, MessageSquareText, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useDemoContext } from '../context/useDemoContext'
import type { Video } from '../types'

export function ShortVideoFeed({ videos }: { videos: Video[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [mutedMap, setMutedMap] = useState<Record<string, boolean>>({})
  const [playingMap, setPlayingMap] = useState<Record<string, boolean>>({})
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([])
  const { state, toggleLike, toggleFollow } = useDemoContext()

  useEffect(() => {
    const currentPlayer = videoRefs.current[activeIndex]
    if (!currentPlayer) return

    currentPlayer.muted = true
    setMutedMap((previous) => ({ ...previous, [videos[activeIndex].id]: true }))
    currentPlayer.play().catch(() => undefined)
    setPlayingMap((previous) => ({ ...previous, [videos[activeIndex].id]: true }))

    videoRefs.current.forEach((video, index) => {
      if (!video || index === activeIndex) return
      video.pause()
      setPlayingMap((previous) => ({ ...previous, [videos[index].id]: false }))
    })
  }, [activeIndex, videos])

  const toggleMute = (index: number) => {
    const video = videoRefs.current[index]
    if (!video) return
    const next = !video.muted
    video.muted = next
    setMutedMap((previous) => ({ ...previous, [videos[index].id]: next }))
  }

  const togglePlayback = (index: number) => {
    const video = videoRefs.current[index]
    if (!video) return
    if (video.paused) {
      video.play().catch(() => undefined)
      setPlayingMap((previous) => ({ ...previous, [videos[index].id]: true }))
      return
    }
    video.pause()
    setPlayingMap((previous) => ({ ...previous, [videos[index].id]: false }))
  }

  return (
    <div className="shorts-feed" aria-live="polite">
      {videos.map((video, index) => {
        const liked = Boolean(state.likes[video.id])
        const followed = Boolean(state.follows[video.creatorId])
        const isPlaying = Boolean(playingMap[video.id])
        const isMuted = Boolean(mutedMap[video.id])

        return (
          <div className="shorts-item" key={video.id}>
            <div className="shorts-item__viewport">
              <video
                ref={(element) => {
                  videoRefs.current[index] = element
                }}
                className="shorts-item__video"
                muted={isMuted}
                playsInline
                loop
                preload="metadata"
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => togglePlayback(index)}
              >
                <source src={video.videoUrl} type="video/mp4" />
              </video>
            </div>

            <div className="shorts-item__controls">
              <button type="button" className="shorts-action" onClick={() => togglePlayback(index)} aria-label={isPlaying ? 'Pause video' : 'Play video'}>
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              </button>
              <button type="button" className="shorts-action" onClick={() => toggleMute(index)} aria-label="Toggle sound">
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
              <button type="button" className={`shorts-action ${liked ? 'is-on' : ''}`} onClick={() => toggleLike(video.id)} aria-label={liked ? 'Unlike video' : 'Like video'}>
                <Heart size={16} />
              </button>
              <button type="button" className="shorts-action" aria-label="Comment on video">
                <MessageSquareText size={16} />
              </button>
            </div>

            <div className="shorts-item__overlay">
              <div className="shorts-item__creator">
                <span>@{video.creatorId}</span>
                <button type="button" className={`follow-pill ${followed ? 'follow-pill--active' : ''}`} onClick={() => toggleFollow(video.creatorId)}>
                  {followed ? 'Following' : 'Follow'}
                </button>
              </div>
              <h3>{video.title}</h3>
              <p>{video.description}</p>
            </div>

            <div className="shorts-nav">
              <button type="button" onClick={() => setActiveIndex((previous) => Math.max(0, previous - 1))} aria-label="Previous short">
                Prev
              </button>
              <button type="button" onClick={() => setActiveIndex((previous) => Math.min(videos.length - 1, previous + 1))} aria-label="Next short">
                Next
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}
