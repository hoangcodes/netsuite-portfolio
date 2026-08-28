import { funFacts } from '@/data/funfacts.js'
import { useScrollReveal } from '@/hooks/useScrollReveal.js'

export default function FunFacts() {
  const ref = useScrollReveal()
  if (funFacts.length === 0) return null

  return (
    <section id="fun-facts" className="py-8 border-t border-line">
      <h2 className="text-sm font-medium uppercase tracking-wide text-ink-muted">
        Fun facts
      </h2>
      <ul ref={ref} className="reveal mt-6 space-y-2.5">
        {funFacts.map((fact, i) => (
          <li key={i} className="flex gap-3 leading-relaxed text-ink">
            <span
              aria-hidden="true"
              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
            />
            <span>{fact}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
