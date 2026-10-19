import { Search, SlidersHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { CategoryFilters } from '../components/CategoryFilters'
import { CreatorCard } from '../components/CreatorCard'
import { VideoCard } from '../components/VideoCard'
import { categories, creators, videos } from '../data/mockData'
import type { Category } from '../types'

function ExplorePage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState<Category>('All')
  const [searchValue, setSearchValue] = useState(searchParams.get('q') ?? '')
  const query = (searchParams.get('q') ?? '').trim().toLowerCase()

  const filteredVideos = useMemo(() => {
    const byCategory = selectedCategory === 'All' ? videos : videos.filter((video) => video.category === selectedCategory)
    if (!query) return byCategory

    return byCategory.filter((video) => {
      const haystack = [video.title, video.description, video.category, creators.find((person) => person.id === video.creatorId)?.name ?? ''].join(' ').toLowerCase()
      return haystack.includes(query)
    })
  }, [query, selectedCategory])

  const matchingCreators = useMemo(() => {
    if (!query) return creators
    return creators.filter((creator) => `${creator.name} ${creator.bio} ${creator.specialties.join(' ')}`.toLowerCase().includes(query))
  }, [query])

  return (
    <div className="page-shell">
      <section className="section-block page-header-block">
        <div>
          <div className="eyebrow">Explore</div>
          <h1>Find your next obsession</h1>
        </div>
        <form
          className="search-inline"
          onSubmit={(event) => {
            event.preventDefault()
            const term = searchValue.trim()
            navigate(term ? `/explore?q=${encodeURIComponent(term)}` : '/explore')
          }}
        >
          <Search size={16} />
          <input
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            aria-label="Search videos and creators"
            placeholder="Search SHARQ"
          />
          <button type="submit" className="search-button">Search</button>
        </form>
      </section>

      <section className="section-block">
        <div className="section-header">
          <h2>Browse categories</h2>
          <span className="muted-pill"><SlidersHorizontal size={14} /> {filteredVideos.length} results</span>
        </div>
        <CategoryFilters categories={categories} selected={selectedCategory} onChange={setSelectedCategory} />
      </section>

      <section className="section-block">
        <div className="section-header">
          <h2>Creators to follow</h2>
        </div>
        <div className="creator-grid">
          {matchingCreators.map((creator) => (
            <CreatorCard key={creator.id} creator={creator} />
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-header">
          <h2>Search results</h2>
          <Link to="/explore">Clear filters</Link>
        </div>
        {filteredVideos.length === 0 ? (
          <div className="empty-state">
            <h3>No videos match your search.</h3>
            <p>Try another keyword or change to a wider category.</p>
          </div>
        ) : (
          <div className="video-grid">
            {filteredVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default ExplorePage
