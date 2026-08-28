import { certifications } from '@/data/certifications.js'
import { useScrollReveal } from '@/hooks/useScrollReveal.js'

// Recursively render a list of certification items. Items are either
// strings (leaf) or objects with a `title` and optional nested `items`.
function CertList({ items }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item, i) => {
        const isLeaf = typeof item === 'string'
        const title = isLeaf ? item : item.title
        const children = isLeaf ? null : item.items
        return (
          <li key={i}>
            <div className="flex items-baseline gap-2 text-sm">
              <span
                aria-hidden="true"
                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-muted"
              />
              <span className="text-ink">{title}</span>
              {!isLeaf && item.meta && (
                <span className="text-ink-muted">— {item.meta}</span>
              )}
            </div>
            {children && children.length > 0 && (
              <div className="mt-1.5 ml-4 border-l border-line pl-4">
                <CertList items={children} />
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export default function Certifications() {
  const ref = useScrollReveal()
  if (certifications.length === 0) return null

  return (
    <section id="certifications" className="py-8 border-t border-line">
      <h2 className="text-sm font-medium uppercase tracking-wide text-ink-muted">
        Certifications
      </h2>

      <div ref={ref} className="reveal mt-6 space-y-6">
        {certifications.map((group, i) => (
          <div key={i}>
            <div className="flex items-baseline gap-2">
              <h3 className="font-medium tracking-tight">{group.title}</h3>
              {group.meta && (
                <span className="text-sm text-ink-muted">{group.meta}</span>
              )}
            </div>
            {group.items && group.items.length > 0 && (
              <div className="mt-2">
                <CertList items={group.items} />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
