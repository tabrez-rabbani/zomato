import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import axios from 'axios'
import { apiUrl } from '../config/api'
import FoodReel from '../components/FoodReel'
import Comments from '../components/Comments'
import ShareReel from '../components/ShareReel'
import '../styles/home.css'

function partnerId(item) {
  return item.foodPartner._id ?? item.foodPartner
}

export default function Home() {
  const [items, setItems] = useState(null)
  const [active, setActive] = useState(0)
  const [muted, setMuted] = useState(true)
  const [panel, setPanel] = useState(null)
  const [following, setFollowing] = useState({})
  const feed = useRef(null)
  const dialog = useRef(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadHome() {
      try {
        const [foodResponse, savedResponse] = await Promise.all([
          axios.get(apiUrl('/api/food'), {
            withCredentials: true,
            timeout: 5000,
            signal: controller.signal,
          }),
          axios.get(apiUrl('/api/food/save'), {
            withCredentials: true,
            timeout: 5000,
            signal: controller.signal,
          }).catch(error => {
            if ([401, 404].includes(error.response?.status)) {
              return { data: { savedFood: [] } }
            }
            throw error
          }),
        ])

        const savedIds = new Set(
          savedResponse.data.savedFood?.map(savedItem => String(savedItem.food?._id || savedItem.food))
        )

        const foods = foodResponse.data.foodItems
          ?.filter(item => item.video && item.foodPartner)
          .map(item => ({ ...item, saved: savedIds.has(String(item._id)) }))

        setItems(foods || [])
      } catch (error) {
        if (axios.isCancel(error)) return
        setItems([])
      }
    }

    loadHome()
    return () => controller.abort()
  }, [])

  const ready = Boolean(items)
  useLayoutEffect(() => {
    const id = new URLSearchParams(window.location.search).get('reel')
    if (ready && id) {
      document.getElementById('reel-' + id)?.scrollIntoView({ behavior: 'instant' })
    }
  }, [ready])

  if (!items) {
    return <main className="home"><span className="home-brand" role="status" aria-label="Loading food reels">zomato</span></main>
  }

  if (!items.length) {
    return (
      <main className="home">
        <span className="home-brand">zomato</span>
        <p role="status" style={{ margin: 'auto', color: 'var(--text)' }}>No food reels available.</p>
      </main>
    )
  }

  const current = items[active]

  function goTo(index) {
    feed.current.scrollTo({ top: index * feed.current.clientHeight })
  }

  function handleScroll(event) {
    const { scrollTop, clientHeight } = event.currentTarget
    const index = Math.round(scrollTop / clientHeight)
    setActive(Math.max(0, Math.min(index, items.length - 1)))
  }

  function openPanel(name) {
    setPanel(name)
    dialog.current.showModal()
  }

  function updateReel(changes) {
    setItems(list => list.map(item => item._id === current._id ? { ...item, ...changes } : item))
  }

  function handleKeys(event) {
    if (panel || !['ArrowDown', 'ArrowUp'].includes(event.key)) return
    event.preventDefault()
    goTo(active + (event.key === 'ArrowDown' ? 1 : -1))
  }

  return (
    <main className="home" onKeyDown={handleKeys}>
      <span className="home-brand">zomato</span>
      <section
        className="reels"
        aria-label="Food reels"
        ref={feed}
        tabIndex={0}
        onScroll={handleScroll}
      >
        {items.map((item, index) => (
          <article id={'reel-' + item._id} key={item._id} className="reel" inert={active !== index} aria-hidden={active !== index}>
            {Math.abs(index - active) <= 1 && (
              <FoodReel
                item={item}
                active={index === active && !panel}
                muted={muted}
                toggleSound={() => setMuted(!muted)}
                openPanel={openPanel}
                updateReel={updateReel}
                following={!!following[partnerId(item)]}
                toggleFollow={() => {
                  const id = partnerId(item)
                  setFollowing(prev => ({ ...prev, [id]: !prev[id] }))
                }}
              />
            )}
          </article>
        ))}
      </section>

      <dialog className="store-menu" ref={dialog} onClose={() => setPanel(null)} aria-label="Reel details">
        <button className="reel-control" aria-label="Close" onClick={() => dialog.current.close()}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg>
        </button>
        {panel === 'comments' && <Comments item={current} updateReel={updateReel} />}
        {panel === 'share' && <ShareReel item={current} updateReel={updateReel} />}
      </dialog>
    </main>
  )
}
