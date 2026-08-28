import { useState } from 'react'
import { asset } from '@/lib/asset.js'

/**
 * A photo carousel that shows one slide at a time. Navigation is manual:
 * position dots plus prev/next buttons below them. When `photos` is empty
 * it renders black placeholder slides.
 */
export default function Carousel({ photos = [] }) {
  // Fall back to three black placeholder slides when no photos are set.
  const slides = photos.length > 0 ? photos : [null, null, null]
  const [index, setIndex] = useState(0)

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length)
  const next = () => setIndex((i) => (i + 1) % slides.length)

  return (
    <div>
      <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-line bg-black">
        {slides.map((src, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-500 ${
              i === index ? 'opacity-100' : 'opacity-0'
            }`}
            aria-hidden={i === index ? undefined : true}
          >
            {src ? (
              <img
                src={asset(src)}
                alt=""
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full bg-black" />
            )}
          </div>
        ))}
      </div>

      {slides.length > 1 && (
        <>
          {/* Position dots */}
          <div className="mt-3 flex justify-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-5 bg-ink' : 'w-1.5 bg-ink-muted/50'
                }`}
              />
            ))}
          </div>

          {/* Prev / next buttons */}
          <div className="mt-3 flex justify-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-line text-ink-muted transition-colors hover:bg-surface-hover hover:text-ink"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-line text-ink-muted transition-colors hover:bg-surface-hover hover:text-ink"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </>
      )}
    </div>
  )
}
