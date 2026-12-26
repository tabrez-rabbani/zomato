import { useEffect, useRef, useState } from 'react'
import '../../styles/profile.css'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { apiUrl } from '../../config/api'

export default function Profile() {
  const player = useRef(null)
  const [selected, setSelected] = useState(null)
  const [profile, setProfile] = useState(null)
  const [foodItems, setFoodItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  function playVideo(food) {
    setSelected(food)
    player.current.showModal()
  }

  const {id} = useParams();

  useEffect(() =>{
    const controller = new AbortController()
    axios.get(apiUrl(`/api/food-partner/${id}`), {
      withCredentials: true,
      signal: controller.signal,
    })
      .then(res => {
        setProfile(res.data.foodPartner)
        setFoodItems(res.data.foodItems || [])
      })
      .catch(err => {
        if (axios.isCancel(err)) return
        setError(err.response?.data?.message || "Unable to load this store.")
      })
      .finally(() => setLoading(false))

    return () => controller.abort()
  }, [id]);

  if (loading) {
    return <main className="profile-page"><p role="status" style={{ textAlign: 'center' }}>Loading store...</p></main>
  }

  if (error) {
    return <main className="profile-page"><p role="alert" style={{ textAlign: 'center' }}>{error}</p></main>
  }

  return (
    <main className="profile-page">
      <article className="profile">
        <header className="profile-header">
          <div className="profile-business">
            <div className="profile-logo">
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <path d="M10 42a22 22 0 0 1 44 0M5 42h54l-5 6H10zM32 20v-5m-4 0h8M18 36q2-6 8-8" />
                <path d="M12 13v8m-4-4h8m32-8v6m-3-3h6" />
              </svg>
            </div>
            <div>
              <h1>{profile?.name || "Food partner"}</h1>
              <address>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                {profile?.address || "Address unavailable"}
              </address>
            </div>
          </div>
          <dl className="profile-stats">
            <div><dt>Food videos</dt><dd>{foodItems.length}</dd></div>
            <div><dt>Contact</dt><dd>{profile?.phone || "-"}</dd></div>
          </dl>
        </header>

        <section className="profile-grid" aria-label="Food videos">
          {foodItems.map(food => (
            <button key={food._id} aria-label={`Play ${food.name} video`} onClick={() => playVideo(food)}>
              <video src={food.video} muted preload="metadata" />
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 4.6a1.5 1.5 0 0 1 2.3-1.3l12 7.4a1.5 1.5 0 0 1 0 2.6l-12 7.4A1.5 1.5 0 0 1 6 19.4Z" />
              </svg>
            </button>
          ))}
          {foodItems.length === 0 && <p style={{ gridColumn: '1 / -1', textAlign: 'center' }}>No food videos yet.</p>}
        </section>
      </article>

      <dialog className="profile-player" ref={player} onClose={() => setSelected(null)} aria-label="Food video">
        <button aria-label="Close video" onClick={() => player.current.close()}>×</button>
        {selected && <video src={selected.video} autoPlay muted playsInline controls loop />}
      </dialog>
    </main>
  )
}
