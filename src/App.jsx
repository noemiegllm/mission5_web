import { useState } from 'react'
import cameraIcon from './assets/camera.png'
import CameraCard from './components/CameraCard'
import { CAMERAS } from './data/cameras'

function App() {
  const [likedIds, setLikedIds] = useState([])
  const [cartCount, setCartCount] = useState(0)
  const [darkMode, setDarkMode] = useState(false)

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

  function toggleDarkMode() {
    document.documentElement.classList.toggle('dark')
    setDarkMode(!darkMode)
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface font-sans text-ink dark:bg-zinc-950 dark:text-zinc-100">
      {/* Header */}
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <a href="#" className="flex items-center gap-3">
            <img src={cameraIcon} alt="" className="size-8 object-contain" />
            <p className="text-xl font-bold">
              PhotoStore
            </p>
          </a>

          <div className="flex items-center gap-3">
            <span className="rounded-lg border border-zinc-200 px-3 py-2 text-sm font-medium dark:border-zinc-700">
              Cart ({cartCount})
            </span>

            <button
              type="button"
              onClick={toggleDarkMode}
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium hover:border-brand dark:border-zinc-700"
            >
              <span>{darkMode ? '☀' : '☾'}</span>
              <span>{darkMode ? 'Light mode' : 'Dark mode'}</span>
            </button>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero / Intro */}
        <section className="px-4 py-14 text-center">
          <h1 className="font-display text-3xl font-bold md:text-5xl">
            PhotoStore, the best quality !
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-zinc-600 dark:text-zinc-400">
            The best digital cameras for your everyday photos and your travels
          </p>
        </section>

        {/* Grille des appareils photo */}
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
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white py-6 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-sm text-zinc-600 dark:text-zinc-400 md:flex-row">
          <p className="font-bold text-ink dark:text-zinc-100">PhotoStore</p>
          <p>123 Camera Street, 75000 Paris</p>
          <p>Phone: +33 1 23 45 67 89</p>
        </div>
      </footer>
    </div>
  )
}

export default App