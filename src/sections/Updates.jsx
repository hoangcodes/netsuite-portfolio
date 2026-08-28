import { updates } from '@/data/updates.js'
import { useScrollReveal } from '@/hooks/useScrollReveal.js'

function formatDate(iso) {
  // Accepts 'YYYY-MM' or 'YYYY-MM-DD'.
  const [year, month] = iso.split('-')
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ]
  const label = month ? `${months[Number(month) - 1]} ${year}` : year
  return label
}

export default function Updates() {
  const ref = useScrollReveal()
  if (updates.length === 0) return null

  return (
    <section className="py-12 border-t border-line">
      <h2 className="text-sm font-medium uppercase tracking-wide text-ink-muted">
        Recent
      </h2>
      <ul ref={ref} className="reveal mt-4 space-y-3">
        {updates.map((u, i) => (
          <li key={i} className="flex gap-4 text-sm">
            <time className="w-20 shrink-0 text-ink-muted">
              {formatDate(u.date)}
            </time>
            <span className="text-ink">{u.text}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
