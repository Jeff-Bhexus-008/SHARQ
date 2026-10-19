import { Clock3, MessageSquareText, Play, ThumbsUp, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { creators } from '../data/mockData'
import { useDemoContext } from '../context/useDemoContext'
import type { Video } from '../types'

export function VideoCard({ video }: { video: Video }) {
  const { state, toggleLike, toggleWatchLater } = useDemoContext()
  const creator = creators.find((person) => person.id === video.creatorId) ?? creators[0]
  const liked = Boolean(state.likes[video.id])
  const saved = Boolean(state.watchLater[video.id])

  return (
    <article className="video-card">
      <Link to={`/watch/${video.id}`} className="video-card__thumb-wrap" aria-label={`Watch ${video.title}`}>
        <img src={video.thumbnail} alt={video.title} className="video-card__thumb" />
        <span className="video-card__duration">{video.duration}</span>
        <span className="video-card__play">
          <Play size={16} />
        </span>
      </Link>

      <div className="video-card__content">
        <div className="video-card__meta">
          <img
            src={creator.avatar}
            alt={creator.name}
            className="video-card__avatar"
          />
          <div>
            <Link to={`/watch/${video.id}`} className="video-card__title">
              {video.title}
            </Link>
            <div className="video-card__creator-row">
              <Link to={`/creator/${video.creatorId}`} className="video-card__creator">
                {creator.name}
              </Link>
              <span>•</span>
              <span>{video.views}</span>
            </div>
          </div>
        </div>

        <div className="video-card__actions">
          <button type="button" className={`mini-action ${liked ? 'is-on' : ''}`} onClick={() => toggleLike(video.id)} aria-label={liked ? 'Unlike this video' : 'Like this video'}>
            <ThumbsUp size={14} />
            <span>{video.likes.toLocaleString()}</span>
          </button>
          <button type="button" className={`mini-action ${saved ? 'is-on' : ''}`} onClick={() => toggleWatchLater(video.id)} aria-label={saved ? 'Remove from Watch Later' : 'Add to Watch Later'}>
            <Clock3 size={14} />
            <span>Save</span>
          </button>
          <div className="mini-action muted">
            <MessageSquareText size={14} />
            <span>{video.comments}</span>
          </div>
        </div>
      </div>
    </article>
  )
}

export function VerticalVideoCard({ video }: { video: Video }) {
  return (
    <article className="short-card">
      <div className="short-card__header">
        <div className="short-card__info">
          <UserRound size={14} />
          <span>{video.creatorId}</span>
        </div>
        <span className="short-card__duration">{video.duration}</span>
      </div>
      <img src={video.thumbnail} alt={video.title} className="short-card__thumb" />
      <div className="short-card__content">
        <h3>{video.title}</h3>
        <p>{video.description}</p>
      </div>
    </article>
  )
}
