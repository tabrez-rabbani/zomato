import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { apiUrl } from '../../config/api'
import '../../styles/create-food.css'

export default function CreateFood() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [video, setVideo] = useState(null)
  const [preview, setPreview] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview)
    }
  }, [preview])

  function handleVideoChange(event) {
    const selectedVideo = event.target.files?.[0] || null
    setVideo(selectedVideo)
    setPreview(selectedVideo ? URL.createObjectURL(selectedVideo) : '')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!name.trim()) {
      setError('Food name is required.')
      return
    }

    if (!video) {
      setError('Please select a video.')
      return
    }

    const formData = new FormData()
    formData.append('name', name.trim())
    formData.append('description', description.trim())
    formData.append('video', video)

    setSubmitting(true)
    try {
      const response = await axios.post(apiUrl('/api/food'), formData, {
        withCredentials: true,
      })
      const partnerId = response.data.food?.foodPartner
      navigate(partnerId ? `/food-partner/${partnerId}` : '/')
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to create this food.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="create-food-page">
      <section className="create-food-card" aria-labelledby="create-food-title">
        <div className="create-food-heading" aria-label="Zomato">zomato</div>
        <h1 id="create-food-title">Create food reel</h1>
        <p className="create-food-subtitle">Add a video and details for your menu.</p>

        <form className="create-food-form" onSubmit={handleSubmit}>
          <label className="create-food-label">
            Food name
            <input
              className="create-food-input"
              type="text"
              name="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Margherita pizza"
              required
            />
          </label>

          <label className="create-food-label">
            Description
            <textarea
              className="create-food-textarea"
              name="description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Describe ingredients and taste"
              required
            />
          </label>

          <label className="create-food-label">
            Food video
            <input
              className="create-food-input"
              type="file"
              name="video"
              accept="video/*"
              onChange={handleVideoChange}
              required
            />
          </label>

          {preview && (
            <div className="create-food-preview" aria-label="Video preview">
              <video src={preview} muted autoPlay loop playsInline controls />
            </div>
          )}

          {error && <p className="create-food-message error" role="alert">{error}</p>}

          <button className="create-food-submit" type="submit" disabled={submitting}>
            {submitting ? 'Publishing...' : 'Publish food reel'}
          </button>
        </form>
      </section>
    </main>
  )
}