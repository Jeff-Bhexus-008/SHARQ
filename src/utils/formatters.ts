export function formatViews(value: string | number): string {
  const numeric = typeof value === 'number' ? value : Number(value.replace(/[^\d]/g, ''))
  if (Number.isNaN(numeric)) {
    return value.toString()
  }

  if (numeric >= 1_000_000) {
    return `${(numeric / 1_000_000).toFixed(1).replace(/\.0$/, '')}M views`
  }

  if (numeric >= 1_000) {
    return `${(numeric / 1_000).toFixed(1).replace(/\.0$/, '')}K views`
  }

  return `${numeric} views`
}

export function formatRelativeDate(date: string): string {
  const target = new Date(date)
  const now = new Date()
  const diffMs = target.getTime() - now.getTime()
  const diffDays = Math.ceil(Math.abs(diffMs) / (1000 * 60 * 60 * 24))

  if (diffDays <= 1) return 'Today'
  if (diffDays < 30) return `${diffDays} days ago`
  if (diffDays < 365) return `${Math.ceil(diffDays / 30)} months ago`
  return `${Math.ceil(diffDays / 365)} years ago`
}

export function parseVideoTime(value: string): number {
  const parts = value.split(':').map(Number)
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2]
  }
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1]
  }
  return Number(parts[0] || 0)
}

export function toTimeLabel(seconds: number): string {
  const safe = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0
  const hours = Math.floor(safe / 3600)
  const minutes = Math.floor((safe % 3600) / 60)
  const secs = (safe % 60).toString().padStart(2, '0')

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs}`
  }

  return `${minutes}:${secs}`
}
