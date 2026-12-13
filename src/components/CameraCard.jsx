export default function CameraCard({ camera, isLiked, onLike, onAddToCart }) {
  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div>
        <img
          src={camera.image}
          alt={camera.name}
          className="h-48 w-full object-cover"
        />

        <div className="p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold">{camera.name}</h2>

            <button
              type="button"
              onClick={() => onLike(camera.id)}
              aria-label={`Like ${camera.name}`}
              className="cursor-pointer rounded-full border border-zinc-200 px-3 py-1 text-sm hover:border-brand active:bg-zinc-200 dark:border-zinc-700 dark:active:bg-zinc-800"
            >
              {isLiked ? '♥' : '♡'}
            </button>
          </div>

          <p className="mt-2 font-semibold text-zinc-600 dark:text-zinc-300">
            ${camera.price}
          </p>
        </div>
      </div>

      <div className="p-4 pt-0">
        <button
          type="button"
          onClick={() => onAddToCart()}
          className="w-full cursor-pointer rounded-lg bg-brand py-2 font-semibold text-white hover:bg-brand-dark active:bg-amber-700 active:scale-95"
        >
          Add to cart
        </button>
      </div>
    </article>
  )
}