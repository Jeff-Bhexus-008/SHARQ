export type Category =
  | 'All'
  | 'Music'
  | 'Comedy'
  | 'Gaming'
  | 'Sports'
  | 'Anime'
  | 'Movies & Trailers'
  | 'Education'
  | 'Technology'
  | 'Lifestyle'

export type Creator = {
  id: string
  name: string
  handle: string
  avatar: string
  bio: string
  followers: number
  verified: boolean
  specialties: string[]
  accent: string
}

export type Video = {
  id: string
  title: string
  description: string
  creatorId: string
  category: Exclude<Category, 'All'>
  thumbnail: string
  videoUrl: string
  duration: string
  views: string
  uploaded: string
  likes: number
  comments: number
  accent: string
  isShort?: boolean
  tags: string[]
}

export type CommentItem = {
  id: string
  author: string
  avatar: string
  text: string
  time: string
}

export type NotificationItem = {
  id: string
  title: string
  detail: string
  time: string
  read: boolean
}

export type DemoSession = {
  name: string
  email: string
}

export type DemoState = {
  likes: Record<string, boolean>
  follows: Record<string, boolean>
  watchLater: Record<string, boolean>
  history: string[]
  comments: Record<string, CommentItem[]>
  notifications: NotificationItem[]
  session: DemoSession | null
}
