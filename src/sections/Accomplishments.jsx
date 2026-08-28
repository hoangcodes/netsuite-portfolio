import { accomplishments } from '@/data/accomplishments.js'
import { useScrollReveal } from '@/hooks/useScrollReveal.js'

export default function Accomplishments() {
  const ref = useScrollReveal()
  if (accomplishments.length === 0) return null

  return (
    <section id="accomplishments" className="py-8 border-t border-line">
      <h2 className="text-sm font-medium uppercase tracking-wide text-ink-muted">
        Accomplishments
      </h2>
      <ul ref={ref} className="reveal mt-6 space-y-3">
        {accomplishments.map((a, i) => (
          <li
            key={i}
            className="flex items-baseline justify-between gap-4 text-sm"
          >
            {a.href ? (
              <a
                href={a.href}
                target="_blank"
                rel="noreferrer noopener"
                className="text-ink underline decoration-line hover:text-accent hover:decoration-accent transition-colors"
              >
                {a.title}
              </a>
            ) : (
              <span className="text-ink">{a.title}</span>
            )}
            {a.year && (
              <span className="shrink-0 text-ink-muted">{a.year}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
