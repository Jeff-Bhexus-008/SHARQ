import {
  useCallback,
  useMemo,
  type PropsWithChildren,
} from 'react'
import { initialNotifications } from '../data/mockData'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { signOutSupabase } from '../lib/supabase'
import type { DemoSession, DemoState, NotificationItem } from '../types'
import { DemoContext, type DemoContextValue } from './demoContextValue'

const defaultState: DemoState = {
  likes: {},
  follows: {},
  watchLater: {},
  history: ['v-2', 'v-7', 'v-4'],
  comments: {},
  notifications: initialNotifications,
  session: null,
}

export function DemoProvider({ children }: PropsWithChildren) {
  const [state, setState] = useLocalStorage<DemoState>('sharq-demo-state-v1', defaultState)

  const toggleLike = useCallback((videoId: string) => {
    setState((previous) => ({
      ...previous,
      likes: { ...previous.likes, [videoId]: !previous.likes[videoId] },
    }))
  }, [setState])

  const toggleFollow = useCallback((creatorId: string) => {
    setState((previous) => ({
      ...previous,
      follows: { ...previous.follows, [creatorId]: !previous.follows[creatorId] },
    }))
  }, [setState])

  const toggleWatchLater = useCallback((videoId: string) => {
    setState((previous) => ({
      ...previous,
      watchLater: { ...previous.watchLater, [videoId]: !previous.watchLater[videoId] },
    }))
  }, [setState])

  const addComment = useCallback((videoId: string, text: string, author = 'You') => {
    const cleanText = text.trim()
    if (!cleanText) return

    setState((previous) => ({
      ...previous,
      comments: {
        ...previous.comments,
        [videoId]: [
          {
            id: `${videoId}-${Date.now()}`,
            author,
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
            text: cleanText,
            time: 'Just now',
          },
          ...(previous.comments[videoId] ?? []),
        ],
      },
    }))
  }, [setState])

  const markViewed = useCallback((videoId: string) => {
    setState((previous) => ({
      ...previous,
      history: [videoId, ...previous.history.filter((item) => item !== videoId)].slice(0, 12),
    }))
  }, [setState])

  const setSession = useCallback((session: DemoSession | null) => {
    setState((previous) => ({ ...previous, session }))
  }, [setState])

  const logout = useCallback(() => {
    signOutSupabase().catch(() => undefined)
    setState((previous) => ({ ...previous, session: null }))
  }, [setState])

  const addNotification = useCallback((notification: NotificationItem) => {
    setState((previous) => ({
      ...previous,
      notifications: [notification, ...previous.notifications],
    }))
  }, [setState])

  const clearNotifications = useCallback(() => {
    setState((previous) => ({ ...previous, notifications: [] }))
  }, [setState])

  const value = useMemo<DemoContextValue>(
    () => ({
      state,
      toggleLike,
      toggleFollow,
      toggleWatchLater,
      addComment,
      markViewed,
      setSession,
      logout,
      addNotification,
      clearNotifications,
    }),
    [addComment, addNotification, clearNotifications, logout, markViewed, setSession, state, toggleFollow, toggleLike, toggleWatchLater],
  )

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>
}
