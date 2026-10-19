import { creators, videos } from '../data/mockData'
import type { Video } from '../types'

export function getVideoById(videoId: string): Video | undefined {
  return videos.find((video) => video.id === videoId)
}

export function getCreatorById(creatorId: string) {
  return creators.find((creator) => creator.id === creatorId)
}

export function getVideosByCategory(category: string) {
  return category === 'All'
    ? videos
    : videos.filter((video) => video.category === category)
}

export function getRelatedVideos(currentVideoId: string, category: string) {
  const sameCategoryVideos = getVideosByCategory(category).filter(
    (video) => video.id !== currentVideoId,
  )

  return sameCategoryVideos.length > 0 ? sameCategoryVideos.slice(0, 4) : videos.slice(0, 4)
}
