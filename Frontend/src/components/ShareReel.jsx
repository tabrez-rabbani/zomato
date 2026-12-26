import { useState } from 'react'
import axios from 'axios'
import { apiUrl } from '../config/api'

export default function ShareReel({ item, updateReel }) {
  const [message, setMessage] = useState('')
  const url = new URL(window.location.pathname, window.location.origin)
  url.searchParams.set('reel', item._id)

  async function share(copy) {
    try {
      if (copy) await navigator.clipboard.writeText(url.href)
      else await navigator.share({ title: item.name, url: url.href })

      const { data } = await axios.post(
        apiUrl('/api/food/share'),
        { foodId: item._id },
        { withCredentials: true }
      )

      updateReel({ shareCount: data.shareCount })
      setMessage(copy ? 'Link copied' : 'Shared')
    } catch (error) {
      if (error.name !== 'AbortError') setMessage('Select the link above to copy it manually.')
    }
  }

  return (
    <>
      <h2 id="panel-title">Share reel</h2>
      <input aria-label="Reel link" readOnly value={url.href} onFocus={event => event.target.select()} />
      <div className="share-buttons">
        <button onClick={() => share(true)}>Copy link</button>
        {navigator.share && <button onClick={() => share(false)}>Share via…</button>}
      </div>
      <span role="status">{message}</span>
    </>
  )
}
