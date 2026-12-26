import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ReelActions from './ReelActions'

export default function FoodReel({
  item, active, muted, toggleSound, openPanel, updateReel, following, toggleFollow,
}) {
  const video = useRef(null)
  const progress = useRef(null)
  const navigate = useNavigate()
  const [paused, setPaused] = useState(false)
  const [failed, setFailed] = useState(false)

  function visitStore() {
    const partner = item.foodPartner
    const partnerId = partner?._id ?? partner
    if (partnerId) {
      navigate(`/food-partner/${partnerId}`)
    }
  }

  useEffect(() => {
    const player = video.current
    if (!active || paused) return

    function syncPlayback() {
      if (document.hidden) {
        player.pause()
      } else {
        player.play().catch(error => {
          if (error.name === 'NotAllowedError') setPaused(true)
        })
      }
    }

    syncPlayback()
    document.addEventListener('visibilitychange', syncPlayback)
    return () => {
      document.removeEventListener('visibilitychange', syncPlayback)
      player.pause()
    }
  }, [active, paused])

  function updateProgress() {
    const { currentTime, duration } = video.current
    progress.current.style.transform = `scaleX(${currentTime / duration || 0})`
  }

  return (
    <>
      <video
        ref={video}
        src={item.video}
        aria-label={item.name}
        loop
        playsInline
        muted={muted}
        preload={active ? 'auto' : 'metadata'}
        onTimeUpdate={updateProgress}
        onError={() => setFailed(true)}
        onClick={() => setPaused(!paused)}
      />
      {failed ? (
        <p className="reel-error" role="status">Video unavailable</p>
      ) : (
        <div className="reel-controls">
          {toggleSound && (
            <button className="reel-control" aria-label={muted ? 'Unmute' : 'Mute'} onClick={toggleSound}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 9h4l5-4v14l-5-4H3z" />
                <path d={muted ? 'm16 10 5 5m0-5-5 5' : 'M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14'} />
              </svg>
            </button>
          )}
          <button className="reel-control" aria-label={paused ? 'Play' : 'Pause'} onClick={() => setPaused(!paused)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d={paused ? 'M7 5v14l12-7z' : 'M7 5h2v14H7zM15 5h2v14h-2z'} />
            </svg>
          </button>
        </div>
      )}
      <ReelActions item={item} updateReel={updateReel} openPanel={openPanel} />
      <div className="reel-info">
        <div className="reel-store">
          <button className="store-avatar" aria-label="Open store" onClick={visitStore}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 11v10h16V11M4 3h16l2 5a3.33 3.33 0 0 1-6.67 0 3.33 3.33 0 0 1-6.66 0A3.33 3.33 0 0 1 2 8zM9 21v-6h6v6" />
            </svg>
          </button>
          <span>{item.foodPartner.name || item.name}</span>
          <button className="follow-store" aria-pressed={following} onClick={toggleFollow}>
            {following ? 'Following' : 'Follow'}
          </button>
        </div>
        {item.foodPartner.name && <h2>{item.name}</h2>}
        {item.description && <p>{item.description}</p>}
        <button className="visit-store" onClick={visitStore}>
          Visit Store
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
        </button>
      </div>
      <div className="reel-progress"><span ref={progress} /></div>
    </>
  )
}
