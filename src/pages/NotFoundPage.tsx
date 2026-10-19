import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="page-shell">
      <div className="empty-state">
        <div className="eyebrow">404</div>
        <h1>Lost in the feed</h1>
        <p>The page you requested doesn’t exist or may have moved.</p>
        <Link to="/" className="primary-button">Go home</Link>
      </div>
    </div>
  )
}

export default NotFoundPage
