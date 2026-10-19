import { Clock3, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CategoryFilters } from '../components/CategoryFilters'
import { CreatorCard } from '../components/CreatorCard'
import { VideoCard } from '../components/VideoCard'
import { categories, creators, videos } from '../data/mockData'
import { useDemoContext } from '../context/useDemoContext'
import { useMemo, useState } from 'react'
import type { Category } from '../types'

function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All')
  const { state } = useDemoContext()
  const featured = videos[0]
  const filteredVideos = useMemo(() => {
    if (selectedCategory === 'All') return videos
    return videos.filter((video) => video.category === selectedCategory)
  }, [selectedCategory])
  const recentVideos = videos.slice(0, 4)
  const trendingVideos = videos.slice(4, 8)

  return (
    <div className="page-shell">
      <section className="hero-panel">
        <div className="hero-panel__copy">
          <div className="eyebrow">Discover your next vibe</div>
          <h1>Uncover culture, creativity, and the internet’s most magnetic moments.</h1>
          <p>
            Browse creator-led stories, music, learning, and entertainment designed to keep you in motion.
          </p>
          <div className="hero-panel__cta-row">
            <Link to="/explore" className="primary-button">Explore now</Link>
            <Link to="/shorts" className="secondary-button">Watch shorts</Link>
          </div>
        </div>

        <div className="hero-panel__video">
          <img src={featured.thumbnail} alt={featured.title} />
          <div className="hero-panel__badge">
            <TrendingUp size={16} />
            <span>Trending</span>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-header">
          <h2>Spotlight</h2>
          <Link to="/explore">See all</Link>
        </div>
        <CategoryFilters categories={categories} selected={selectedCategory} onChange={setSelectedCategory} />
      </section>

      <section className="section-block">
        <div className="section-header">
          <h2>Recommended for you</h2>
          <div className="muted-pill"><Clock3 size={14} /> Fresh picks</div>
        </div>
        <div className="video-grid">
          {filteredVideos.slice(0, 6).map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      <div className="split-layout">
        <section className="section-block compact">
          <div className="section-header">
            <h2>Trending</h2>
            <Link to="/explore">View all</Link>
          </div>
          <div className="mini-list">
            {trendingVideos.map((video) => (
              <Link to={`/watch/${video.id}`} key={video.id} className="mini-list__item">
                <img src={video.thumbnail} alt={video.title} />
                <div>
                  <strong>{video.title}</strong>
                  <span>{video.views}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="section-block compact">
          <div className="section-header">
            <h2>Popular creators</h2>
            <Link to="/explore">Discover</Link>
          </div>
          <div className="creator-grid">
            {creators.slice(0, 4).map((creator) => (
              <CreatorCard key={creator.id} creator={creator} />
            ))}
          </div>
        </section>
      </div>

      <section className="section-block">
        <div className="section-header">
          <h2>Recently uploaded</h2>
          <Link to="/explore">Browse</Link>
        </div>
        <div className="video-grid">
          {recentVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      <section className="section-block compact">
        <div className="section-header">
          <h2>Continue watching</h2>
        </div>
        <div className="history-list">
          {state.history.slice(0, 3).map((videoId) => {
            const video = videos.find((item) => item.id === videoId)
            if (!video) return null
            return (
              <Link key={video.id} to={`/watch/${video.id}`} className="history-list__item">
                <img src={video.thumbnail} alt={video.title} />
                <div>
                  <strong>{video.title}</strong>
                  <span>{video.views}</span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default HomePage
