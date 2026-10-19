import { Bell, Compass, Home, Plus, Search, UserRound, Video } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { creators } from '../data/mockData'
import { useDemoContext } from '../context/useDemoContext'

const navItems = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/shorts', label: 'Shorts', icon: Video },
  { to: '/upload', label: 'Create', icon: Plus },
  { to: '/profile', label: 'Profile', icon: UserRound },
]

function BrandMark() {
  return (
    <div className="brand-mark" aria-label="SHARQ home">
      <span className="brand-mark__shape" />
      <span className="brand-mark__shape brand-mark__shape--inner" />
    </div>
  )
}

export function AppLayout({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const [searchValue, setSearchValue] = useState('')
  const { state, logout } = useDemoContext()
  const unreadNotifications = state.notifications.filter((item) => !item.read).length

  const handleSearchSubmit = (event?: React.FormEvent<HTMLFormElement>) => {
    event?.preventDefault()
    const term = searchValue.trim()
    navigate(term ? `/explore?q=${encodeURIComponent(term)}` : '/explore')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-row">
          <Link to="/" className="brand" aria-label="SHARQ home">
            <BrandMark />
            <span>SHARQ</span>
          </Link>
        </div>

        <nav className="sidebar-nav" aria-label="Primary navigation">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mini-card">
          <div className="mini-card__label">Trending</div>
          <div className="mini-card__value">#NightMode</div>
          <div className="mini-card__value">#CreatorOps</div>
        </div>

        <div className="sidebar-profile">
          <img
            src={creators[0].avatar}
            alt={creators[0].name}
            className="sidebar-profile__avatar"
          />
          <div>
            <div className="sidebar-profile__name">Ava Brooks</div>
            <div className="sidebar-profile__meta">Premium creator</div>
          </div>
        </div>
      </aside>

      <div className="main-panel">
        <header className="topbar">
          <form className="topbar__search" onSubmit={handleSearchSubmit}>
            <Search size={18} />
            <input
              type="search"
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="Search videos, creators, categories"
              aria-label="Search videos and creators"
            />
            <button type="submit" className="search-button">Search</button>
          </form>

          <div className="topbar__actions">
            <Link to="/notifications" className="icon-button" aria-label="Notifications">
              <Bell size={18} />
              {unreadNotifications > 0 && <span className="badge">{unreadNotifications}</span>}
            </Link>
            <Link to="/profile" className="profile-chip" aria-label="Profile">
              <img src={creators[0].avatar} alt="Profile avatar" />
              <span>{state.session?.name?.split(' ')[0] || 'Ava'}</span>
            </Link>
            {state.session && (
              <button type="button" className="secondary-button" onClick={() => logout()}>
                Log out
              </button>
            )}
          </div>
        </header>

        <main className="content-area">{children}</main>
      </div>

      <aside className="watch-panel">
        <div className="watch-panel__title">Discover</div>
        <div className="watch-panel__item">
          <div className="watch-panel__chip">Hot</div>
          <span>Night drive edits</span>
        </div>
        <div className="watch-panel__item">
          <div className="watch-panel__chip chip-alt">Live</div>
          <span>Creator labs</span>
        </div>
        <div className="watch-panel__item">
          <div className="watch-panel__chip chip-alt-2">New</div>
          <span>Remote workspace</span>
        </div>

        <div className="watch-panel__card">
          <div className="watch-panel__heading">Daily pulse</div>
          <div className="watch-panel__metric">4.8M watching</div>
          <div className="watch-panel__mini-graph">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      </aside>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `mobile-nav__item ${isActive ? 'is-active' : ''}`}
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
