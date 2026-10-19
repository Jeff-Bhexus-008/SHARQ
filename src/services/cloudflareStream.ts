export type CloudflareStreamUploadRequest = {
  fileName: string
  contentType: string
  title: string
  description?: string
  category?: string
  visibility?: 'public' | 'private' | 'followers'
}

export async function createCloudflareStreamUploadUrl(_payload: CloudflareStreamUploadRequest) {
  const endpoint = import.meta.env.VITE_CLOUDFLARE_STREAM_API_URL as string | undefined

  if (!endpoint) {
    throw new Error(
      'Cloudflare Stream is not configured. Add VITE_CLOUDFLARE_STREAM_API_URL to your environment and provide a server-side endpoint that issues signed upload URLs.',
    )
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(_payload),
  })

  if (!response.ok) {
    const body = await response.text()
    throw new Error(body || 'Cloudflare Stream upload request failed.')
  }

  return response.json() as Promise<{
    uploadUrl: string
    streamId: string
    playbackUrl?: string
    status: 'pending' | 'ready' | 'processing'
  }>
}
