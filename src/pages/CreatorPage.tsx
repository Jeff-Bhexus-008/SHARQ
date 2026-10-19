import { CheckCircle2, Users } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { VideoCard } from '../components/VideoCard'
import { creators, videos } from '../data/mockData'
import { useDemoContext } from '../context/useDemoContext'

function CreatorPage() {
  const { creatorId } = useParams()
  const { state, toggleFollow } = useDemoContext()
  const creator = creators.find((person) => person.id === creatorId)

  if (!creator) {
    return (
      <div className="page-shell">
        <div className="empty-state">
          <h3>Creator not found.</h3>
          <p>The requested creator profile is unavailable.</p>
          <Link to="/explore" className="primary-button">Explore creators</Link>
        </div>
      </div>
    )
  }

  const creatorVideos = videos.filter((video) => video.creatorId === creator.id)
  const followed = Boolean(state.follows[creator.id])

  return (
    <div className="page-shell">
      <section className="creator-hero">
        <img src={creator.avatar} alt={creator.name} className="creator-hero__avatar" />
        <div>
          <div className="name-row">
            <h1>{creator.name}</h1>
            {creator.verified && <CheckCircle2 size={18} className="verified-icon" />}
          </div>
          <div className="creator-hero__handle">{creator.handle}</div>
          <p>{creator.bio}</p>
          <div className="creator-hero__meta">
            <span><Users size={16} /> {creator.followers.toLocaleString()} followers</span>
            <span>{creator.specialties.join(' • ')}</span>
          </div>
          <button type="button" className={`primary-button ${followed ? 'is-muted' : ''}`} onClick={() => toggleFollow(creator.id)}>
            {followed ? 'Following' : 'Follow'}
          </button>
        </div>
      </section>

      <section className="section-block">
        <div className="section-header">
          <h2>Latest uploads</h2>
        </div>
        <div className="video-grid">
          {creatorVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default CreatorPage
