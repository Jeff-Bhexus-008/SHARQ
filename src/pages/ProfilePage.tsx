import { Bookmark, CircleUserRound, History, LogOut, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useDemoContext } from '../context/useDemoContext'
import { videos } from '../data/mockData'

function ProfilePage() {
  const { state, setSession } = useDemoContext()
  const watchLater = videos.filter((video) => state.watchLater[video.id])

  return (
    <div className="page-shell">
      <section className="profile-card">
        <div className="profile-card__header">
          <div className="profile-card__avatar-wrap">
            <CircleUserRound size={48} />
          </div>
          <div>
            <div className="eyebrow">Profile</div>
            <h1>{state.session?.name ?? 'Ava Brooks'}</h1>
          </div>
          <button type="button" className="secondary-button secondary-button--small" onClick={() => setSession(null)}>
            <LogOut size={16} />
            Sign out
          </button>
        </div>

        <div className="profile-stats">
          <div>
            <strong>18.4K</strong>
            <span>followers</span>
          </div>
          <div>
            <strong>248</strong>
            <span>videos</span>
          </div>
          <div>
            <strong>91%</strong>
            <span>engagement</span>
          </div>
        </div>
      </section>

      <div className="split-layout">
        <section className="section-block compact">
          <div className="section-header">
            <h2><Bookmark size={16} /> Watch later</h2>
          </div>
          {watchLater.length === 0 ? (
            <div className="empty-state compact">No saved videos yet.</div>
          ) : (
            <div className="history-list">
              {watchLater.map((video) => (
                <Link key={video.id} to={`/watch/${video.id}`} className="history-list__item">
                  <img src={video.thumbnail} alt={video.title} />
                  <div>
                    <strong>{video.title}</strong>
                    <span>{video.views}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="section-block compact">
          <div className="section-header">
            <h2><History size={16} /> Viewing history</h2>
          </div>
          <div className="history-list">
            {state.history.slice(0, 4).map((videoId) => {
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

      <section className="section-block compact">
        <div className="section-header">
          <h2><Sparkles size={16} /> Demo features</h2>
        </div>
        <div className="demo-feature-list">
          <div>• Likes and follows are stored locally in browser storage.</div>
          <div>• Notifications and watch later lists persist across reloads.</div>
          <div>• Real backend APIs are still required for production accounts.</div>
        </div>
      </section>
    </div>
  )
}

export default ProfilePage
