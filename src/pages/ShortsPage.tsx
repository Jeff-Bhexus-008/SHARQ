import { ShortVideoFeed } from '../components/ShortVideoFeed'
import { videos } from '../data/mockData'

function ShortsPage() {
  const shorts = videos.filter((video) => !video.isShort).slice(0, 9)

  return (
    <div className="page-shell shorts-shell">
      <div className="section-header">
        <div>
          <div className="eyebrow">Shorts</div>
          <h1>Pulse-picked clips</h1>
        </div>
      </div>
      <ShortVideoFeed videos={shorts} />
    </div>
  )
}

export default ShortsPage
