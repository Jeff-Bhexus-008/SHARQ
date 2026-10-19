import { type ChangeEvent, type DragEvent, type FormEvent, useState } from 'react'
import { UploadCloud } from 'lucide-react'

function UploadPage() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Technology')
  const [visibility, setVisibility] = useState('Public')
  const [preview, setPreview] = useState<string | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const [status, setStatus] = useState<{ type: 'idle' | 'error' | 'success'; message: string }>({
    type: 'idle',
    message: '',
  })

  const handleFile = (file?: File | null) => {
    if (!file) return

    if (!file.type.startsWith('video/')) {
      setStatus({ type: 'error', message: 'Please select a valid video file.' })
      return
    }

    const objectUrl = URL.createObjectURL(file)
    setPreview(objectUrl)
    setStatus({ type: 'success', message: `Preview ready for “${file.name}”. Local preview only; actual publishing requires a backend storage service.` })
  }

  const onDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault()
    setDragActive(false)
    handleFile(event.dataTransfer.files?.[0])
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()

    if (!title.trim() || !description.trim()) {
      setStatus({ type: 'error', message: 'Title and description are required.' })
      return
    }

    setStatus({
      type: 'success',
      message: `Demo preview saved locally for ${title}. Publishing to SHARQ still requires a backend upload pipeline.`,
    })
  }

  return (
    <div className="page-shell">
      <section className="section-block upload-shell">
        <div className="section-header">
          <div>
            <div className="eyebrow">Upload</div>
            <h1>Share your next story</h1>
          </div>
        </div>

        <form className="upload-form" onSubmit={onSubmit}>
          <label
            className={`upload-dropzone ${dragActive ? 'is-active' : ''}`}
            onDragOver={(event) => {
              event.preventDefault()
              setDragActive(true)
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={onDrop}
          >
            <UploadCloud size={32} />
            <span>Drag & drop a video file here</span>
            <input
              type="file"
              accept="video/*"
              aria-label="Choose a video to upload"
              onChange={(event: ChangeEvent<HTMLInputElement>) => handleFile(event.target.files?.[0])}
            />
          </label>

          {preview && (
            <div className="upload-preview">
              <video src={preview} controls className="upload-preview__video" />
            </div>
          )}

          <div className="form-grid">
            <label>
              <span>Title</span>
              <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Give your video a memorable title" />
            </label>

            <label>
              <span>Category</span>
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                <option>Music</option>
                <option>Comedy</option>
                <option>Gaming</option>
                <option>Sports</option>
                <option>Anime</option>
                <option>Movies & Trailers</option>
                <option>Education</option>
                <option>Technology</option>
                <option>Lifestyle</option>
              </select>
            </label>
          </div>

          <label>
            <span>Description</span>
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Tell viewers what makes this video worth watching"
            />
          </label>

          <label>
            <span>Visibility</span>
            <select value={visibility} onChange={(event) => setVisibility(event.target.value)}>
              <option>Public</option>
              <option>Followers only</option>
              <option>Private</option>
            </select>
          </label>

          {status.message && (
            <div className={`status-message status-message--${status.type}`}>
              {status.message}
            </div>
          )}

          <div className="upload-actions">
            <button type="submit" className="primary-button">Publish preview</button>
            <button type="button" className="secondary-button">Save draft</button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default UploadPage
