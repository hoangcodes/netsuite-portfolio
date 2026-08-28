import Carousel from '@/components/ui/Carousel.jsx'
import { companies, recognitionPhotos } from '@/data/recognition.js'

export default function Recognition() {
  return (
    <div className="pt-8 pb-16 sm:pt-10">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Recognition
      </h1>

      {/* Section 1: notable companies */}
      <section className="mt-10">
        <h2 className="text-sm font-medium uppercase tracking-wide text-ink-muted">
          Notable companies worked with / for
        </h2>
        {companies.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-ink">
            {companies.map((c, i) => (
              <li key={i}>{typeof c === 'string' ? c : c.name}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-ink-muted">To be added.</p>
        )}
      </section>

      <hr className="my-10 border-line" />

      {/* Section 2: photo carousel (black placeholders for now) */}
      <section>
        <Carousel photos={recognitionPhotos} />
      </section>
    </div>
  )
}
