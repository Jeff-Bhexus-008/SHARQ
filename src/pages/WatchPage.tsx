import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { VideoPlayer } from '../components/VideoPlayer'
import { creators } from '../data/mockData'
import { getRelatedVideos, getVideoById } from '../services/demoService'

function WatchPage() {
  const { videoId } = useParams()
  const video = getVideoById(videoId ?? '')
  const creator = creators.find((person) => person.id === video?.creatorId)
  const relatedVideos = useMemo(
    () => (video ? getRelatedVideos(video.id, video.category) : []),
    [video],
  )

  if (!video) {
    return (
      <div className="page-shell">
        <div className="empty-state">
          <h3>Video not found.</h3>
          <p>This clip is unavailable or the ID is invalid.</p>
          <Link to="/" className="primary-button">Back home</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="page-shell">
      <div className="watch-creator-card">
        <img src={creator?.avatar ?? creators[0].avatar} alt={creator?.name ?? 'Creator'} />
        <div>
          <strong>{creator?.name ?? 'Creator'}</strong>
          <span>{creator?.handle ?? '@creator'}</span>
        </div>
        <Link to={`/creator/${video.creatorId}`} className="secondary-button secondary-button--small">View profile</Link>
      </div>

      <VideoPlayer video={video} relatedVideos={relatedVideos} />
    </div>
  )
}

export default WatchPage
