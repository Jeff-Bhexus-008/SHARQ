import assert from 'node:assert/strict'
import { test } from 'node:test'
import { videos } from '../src/data/mockData.ts'
import { getRelatedVideos, getVideoById, getVideosByCategory } from '../src/services/demoService.ts'

const ids = (list: { id: string }[]) => list.map((video) => video.id)

test('getVideoById finds a seeded video and returns undefined for unknown ids', () => {
  assert.equal(getVideoById('v-1')?.id, 'v-1')
  assert.equal(getVideoById('v-missing'), undefined)
})

test('getVideosByCategory filters by category and treats All as unfiltered', () => {
  assert.equal(getVideosByCategory('All').length, videos.length)
  assert.deepEqual(ids(getVideosByCategory('Music')), ['v-1', 'v-11'])
  assert.deepEqual(getVideosByCategory('Nothing'), [])
})

test('getRelatedVideos keeps the current video out of a shared category', () => {
  const related = getRelatedVideos('v-1', 'Music')
  assert.deepEqual(ids(related), ['v-11'])
  assert.ok(!ids(related).includes('v-1'))
})

test('getRelatedVideos never returns the video being watched when it is alone in its category', () => {
  for (const video of videos) {
    const related = getRelatedVideos(video.id, video.category)
    assert.ok(
      !ids(related).includes(video.id),
      `${video.id} (${video.category}) listed itself under related videos`,
    )
  }
})

test('getRelatedVideos falls back to other videos for a single-video category', () => {
  const education = getVideoById('v-2')
  assert.ok(education)
  assert.deepEqual(ids(getVideosByCategory('Education')), ['v-2'])

  const related = getRelatedVideos(education.id, education.category)
  assert.deepEqual(ids(related), ['v-1', 'v-3', 'v-4', 'v-5'])
})

test('getRelatedVideos caps the list at four and never duplicates a video', () => {
  for (const video of videos) {
    const related = getRelatedVideos(video.id, video.category)
    assert.ok(related.length <= 4, `${video.id} returned ${related.length} related videos`)
    assert.equal(new Set(ids(related)).size, related.length)
  }
})
