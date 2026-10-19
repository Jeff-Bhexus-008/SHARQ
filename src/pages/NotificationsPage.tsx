import { BellRing } from 'lucide-react'
import { useDemoContext } from '../context/useDemoContext'

function NotificationsPage() {
  const { state, clearNotifications } = useDemoContext()

  return (
    <div className="page-shell">
      <section className="section-block">
        <div className="section-header">
          <div>
            <div className="eyebrow">Inbox</div>
            <h1>Notifications</h1>
          </div>
          <button type="button" className="secondary-button secondary-button--small" onClick={clearNotifications}>
            Clear all
          </button>
        </div>

        {state.notifications.length === 0 ? (
          <div className="empty-state">
            <BellRing size={22} />
            <h3>All caught up.</h3>
            <p>You’re up to date with SHARQ.</p>
          </div>
        ) : (
          <div className="notification-list">
            {state.notifications.map((item) => (
              <div key={item.id} className={`notification-item ${item.read ? 'is-read' : ''}`}>
                <div className="notification-item__dot" />
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                </div>
                <span>{item.time}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default NotificationsPage
