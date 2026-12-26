import axios from 'axios'
import { apiUrl } from '../config/api'

function Action({ label, icon, count, pressed, onClick }) {
  return (
    <button aria-label={label} aria-pressed={pressed} onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>
      <span>{count.toLocaleString('en-US')}</span>
    </button>
  )
}

export default function ReelActions({ item, updateReel, openPanel }) {
  const { liked = false, saved = false } = item
  const likeCount = item.likeCount ?? 0
  const saveCount = item.saveCount ?? 0
  const commentCount = item.commentCount ?? 0
  const shareCount = item.shareCount ?? 0

  async function toggleLike() {
    try {
      const { data } = await axios.post(
        apiUrl('/api/food/like'),
        { foodId: item._id },
        { withCredentials: true }
      )

      const nextLiked = Boolean(data.success)
      updateReel({
        liked: nextLiked,
        likeCount: Math.max(0, likeCount + (nextLiked ? (liked ? 0 : 1) : (liked ? -1 : 0))),
      })
    } catch {
      return
    }
  }

  async function toggleSave() {
    try {
      const { data } = await axios.post(
        apiUrl('/api/food/save'),
        { foodId: item._id },
        { withCredentials: true }
      )

      const nextSaved = Boolean(data.success)
      updateReel({
        saved: nextSaved,
        saveCount: Math.max(0, saveCount + (nextSaved ? (saved ? 0 : 1) : (saved ? -1 : 0))),
      })
    } catch {
      return
    }
  }

  return (
    <div className="reel-actions" role="group" aria-label="Reel actions">
      <Action
        label="Like"
        icon="M12 21C10 19 2 14 2 7.8A5.4 5.4 0 0 1 12 5a5.4 5.4 0 0 1 10 2.8C22 14 14 19 12 21Z"
        count={likeCount}
        pressed={liked}
        onClick={toggleLike}
      />
      <Action
        label="Comments"
        icon="M20.5 16.4A9.5 9.5 0 1 0 16 20.6l5.5 1.1Z"
        count={commentCount}
        onClick={() => openPanel('comments')}
      />
      <Action
        label="Share"
        icon="M21.8 3.5 12.4 21a.6.6 0 0 1-1.1-.1L8.5 12 2 4a.6.6 0 0 1 .5-1h18.8q.8 0 .5.5ZM8.5 12l7-5"
        count={shareCount}
        onClick={() => openPanel('share')}
      />
      <Action
        label="Save"
        icon="M5 4a1.5 1.5 0 0 1 1.5-1.5h11A1.5 1.5 0 0 1 19 4v17l-7-5.5L5 21Z"
        count={saveCount}
        pressed={saved}
        onClick={toggleSave}
      />
    </div>
  )
}
