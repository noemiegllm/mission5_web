import { useState } from 'react'
import cameraIcon from './assets/camera.png'
import CameraCard from './components/CameraCard'
import { CAMERAS } from './data/cameras'

function App() {
  const [likedIds, setLikedIds] = useState([])
  const [cartCount, setCartCount] = useState(0)

  function handleLike(id) {
    if (likedIds.includes(id)) {
      setLikedIds(likedIds.filter((item) => item !== id))
    } else {
      setLikedIds([...likedIds, id])
    }
  }

  function handleAddToCart() {
    setCartCount(cartCount + 1)
  }

  return (
    <div className="min-h-screen bg-surface font-sans text-ink">
      {/* Header */}
      <header className="border-b border-zinc-200 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <a href="#" className="flex items-center gap-3">
            <img src={cameraIcon} alt="" className="size-8 object-contain" />
            <p className="text-xl font-bold">PhotoStore</p>
          </a>

          <div className="flex items-center gap-3">
            <span className="rounded-lg border border-zinc-200 px-3 py-2 text-sm font-medium">
              Cart ({cartCount})
            </span>

            <button
              type="button"
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium hover:border-brand"
            >
              <span>☾</span>
              <span>Dark mode</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Hero / Intro */}
      <section className="px-4 py-14 text-center">
        <h1 className="font-display text-3xl font-bold md:text-5xl">
          PhotoStore, the best quality !
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-zinc-600">
          The best digital cameras for your everyday photos and your travels
        </p>
      </section>

      {/* Grille des appareils photo (4 par ligne sur grand écran) */}
      <section className="mx-auto max-w-7xl px-4 pb-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {CAMERAS.map((camera) => (
            <CameraCard
              key={camera.id}
              camera={camera}
              isLiked={likedIds.includes(camera.id)}
              onLike={handleLike}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </section>

      <footer className="border-t border-zinc-200 bg-white py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-sm text-zinc-600 md:flex-row">
          <p className="font-bold text-ink">PhotoStore</p>
          <p>1120 Avenue Jules, 75000 Paris</p>
          <p>Phone: +33 1 23 45 67 89</p>
        </div>
      </footer>
    </div>
  )
}

export default App