import { createContext } from 'react'
import type { DemoSession, DemoState, NotificationItem } from '../types'

export type DemoContextValue = {
  state: DemoState
  toggleLike: (videoId: string) => void
  toggleFollow: (creatorId: string) => void
  toggleWatchLater: (videoId: string) => void
  addComment: (videoId: string, text: string, author?: string) => void
  markViewed: (videoId: string) => void
  setSession: (session: DemoSession | null) => void
  logout: () => void
  addNotification: (notification: NotificationItem) => void
  clearNotifications: () => void
}

export const DemoContext = createContext<DemoContextValue | undefined>(undefined)
