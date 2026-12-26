import { useEffect, useState } from 'react'
import axios from 'axios'
import { apiUrl } from '../config/api'

export default function Comments({ item, updateReel }) {
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    axios.get(apiUrl(`/api/food/comment/${item._id}`), {
      withCredentials: true,
      signal: controller.signal,
    }).then(({ data }) => {
      setComments(data.comments || [])
    }).catch(() => {
      setError('Unable to load comments.')
    }).finally(() => setLoading(false))

    return () => controller.abort()
  }, [item._id])

  async function addComment(event) {
    event.preventDefault()
    const input = event.currentTarget.elements.comment
    const text = input.value.trim()
    if (!text) return

    try {
      const { data } = await axios.post(
        apiUrl('/api/food/comment'),
        { foodId: item._id, text },
        { withCredentials: true }
      )

      setComments(list => [data.comment, ...list])
      updateReel({ commentCount: (item.commentCount ?? 0) + 1 })
      input.value = ''
    } catch {
      setError('Unable to add comment.')
    }
  }

  return (
    <>
      <h2 id="panel-title">Comments</h2>
      <div className="comment-list" aria-live="polite">
        {error && <p role="alert">{error}</p>}
        {loading && <p>Loading comments...</p>}
        {!loading && !comments.length && <p>Be the first to comment.</p>}
        {comments.map(comment => (
          <p key={comment._id}>
            <strong>{comment.user?.fullName || 'User'}</strong>
            {comment.text}
          </p>
        ))}
      </div>
      <form className="comment-form" onSubmit={addComment}>
        <input name="comment" aria-label="Add a comment" placeholder="Add a comment…" maxLength={500} required />
        <button>Post</button>
      </form>
    </>
  )
}
