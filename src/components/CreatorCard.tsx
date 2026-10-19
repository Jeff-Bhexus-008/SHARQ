import { CheckCircle2, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Creator } from '../types'

export function CreatorCard({ creator }: { creator: Creator }) {
  return (
    <Link to={`/creator/${creator.id}`} className="creator-card" aria-label={`View ${creator.name} profile`}>
      <img src={creator.avatar} alt={creator.name} className="creator-card__avatar" />
      <div className="creator-card__name-row">
        <span>{creator.name}</span>
        {creator.verified && <CheckCircle2 size={14} className="creator-card__verified" />}
      </div>
      <div className="creator-card__handle">{creator.handle}</div>
      <div className="creator-card__meta">
        <Users size={14} />
        <span>{creator.followers.toLocaleString()} followers</span>
      </div>
    </Link>
  )
}
