export function VideoCardSkeleton() {
  return (
    <div className="skeleton-card" aria-label="Loading video card">
      <div className="skeleton skeleton--thumb" />
      <div className="skeleton skeleton--line sm" />
      <div className="skeleton skeleton--line" />
      <div className="skeleton skeleton--line xs" />
    </div>
  )
}

export function CreatorCardSkeleton() {
  return <div className="skeleton avatar-skeleton" aria-label="Loading creator card" />
}
