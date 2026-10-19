import { Fullscreen, Heart, MessageSquareText, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useDemoContext } from '../context/useDemoContext'
import type { Video } from '../types'
import { toTimeLabel } from '../utils/formatters'

export function VideoPlayer({ video, relatedVideos }: { video: Video; relatedVideos: Video[] }) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const { state, toggleLike, addComment } = useDemoContext()
  const liked = Boolean(state.likes[video.id])

  useEffect(() => {
    const player = videoRef.current
    if (!player) return

    const onLoadedMetadata = () => {
      setDuration(player.duration || 0)
    }
    const onTimeUpdate = () => setCurrentTime(player.currentTime || 0)
    const onEnded = () => setIsPlaying(false)

    player.addEventListener('loadedmetadata', onLoadedMetadata)
    player.addEventListener('timeupdate', onTimeUpdate)
    player.addEventListener('ended', onEnded)

    return () => {
      player.removeEventListener('loadedmetadata', onLoadedMetadata)
      player.removeEventListener('timeupdate', onTimeUpdate)
      player.removeEventListener('ended', onEnded)
    }
  }, [video.id])

  const comments = useMemo(() => state.comments[video.id] ?? [], [state.comments, video.id])

  const handleTogglePlay = async () => {
    const player = videoRef.current
    if (!player) return

    if (player.paused) {
      try {
        await player.play()
        setIsPlaying(true)
      } catch {
        setIsPlaying(false)
      }
      return
    }

    player.pause()
    setIsPlaying(false)
  }

  const handleSeek = (value: number) => {
    const player = videoRef.current
    if (!player) return
    player.currentTime = value
    setCurrentTime(value)
  }

  const handleVolumeToggle = () => {
    const player = videoRef.current
    if (!player) return
    player.muted = !player.muted
    setMuted(player.muted)
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const input = form.elements.namedItem('comment') as HTMLInputElement | null
    if (!input) return
    addComment(video.id, input.value)
    form.reset()
  }

  return (
    <div className="watch-layout">
      <div className="watch-layout__main">
        <div className="video-shell">
          <video ref={videoRef} className="video-shell__player" controls={false} muted={muted} preload="metadata">
            <source src={video.videoUrl} type="video/mp4" />
            Your browser does not support HTML5 video.
          </video>
          <div className="video-shell__overlay">
            <button type="button" className="player-icon" aria-label={isPlaying ? 'Pause video' : 'Play video'} onClick={handleTogglePlay}>
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            </button>
          </div>
        </div>

        <div className="player-controls">
          <input
            type="range"
            min={0}
            max={Math.max(duration, 1)}
            step={0.1}
            value={Math.min(currentTime, Math.max(duration, 1))}
            aria-label="Seek through video"
            onChange={(event) => handleSeek(Number(event.target.value))}
          />
          <div className="player-controls__footer">
            <div className="player-controls__time">
              {toTimeLabel(currentTime)} / {toTimeLabel(duration)}
            </div>
            <div className="player-controls__buttons">
              <button type="button" className="icon-button icon-button--dark" aria-label={muted ? 'Unmute video' : 'Mute video'} onClick={handleVolumeToggle}>
                {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
              <button type="button" className="icon-button icon-button--dark" aria-label="Enter fullscreen" onClick={() => videoRef.current?.requestFullscreen()}>
                <Fullscreen size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="watch-header">
          <div>
            <div className="eyebrow">{video.category}</div>
            <h1>{video.title}</h1>
          </div>
          <div className="watch-header__actions">
            <button type="button" className={`action-pill ${liked ? 'action-pill--active' : ''}`} onClick={() => toggleLike(video.id)} aria-label={liked ? 'Unlike video' : 'Like video'}>
              <Heart size={16} />
              <span>{video.likes.toLocaleString()}</span>
            </button>
            <button type="button" className="action-pill" aria-label="Share video">
              <MessageSquareText size={16} />
              <span>Share</span>
            </button>
          </div>
        </div>

        <p className="watch-description">{video.description}</p>

        <div className="comment-box">
          <h3>Comments</h3>
          <form onSubmit={handleSubmit} className="comment-form">
            <input type="text" name="comment" placeholder="Share your thoughts" aria-label="Leave a comment" />
            <button type="submit">Comment</button>
          </form>

          <div className="comment-list">
            {comments.length === 0 ? (
              <div className="empty-state compact">No comments yet.</div>
            ) : (
              comments.map((comment) => (
                <div key={comment.id} className="comment-item">
                  <img src={comment.avatar} alt={comment.author} className="comment-item__avatar" />
                  <div>
                    <div className="comment-item__meta">
                      <strong>{comment.author}</strong>
                      <span>{comment.time}</span>
                    </div>
                    <p>{comment.text}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <aside className="watch-layout__aside">
        <h3>Related videos</h3>
        <div className="related-list">
          {relatedVideos.map((item) => (
            <a href={`/watch/${item.id}`} key={item.id} className="related-item">
              <img src={item.thumbnail} alt={item.title} />
              <div>
                <div className="related-item__title">{item.title}</div>
                <div className="related-item__meta">{item.views} • {item.duration}</div>
              </div>
            </a>
          ))}
        </div>
      </aside>
    </div>
  )
}
