import { education } from '@/data/education.js'
import { asset } from '@/lib/asset.js'
import { useScrollReveal } from '@/hooks/useScrollReveal.js'

export default function Education() {
  const ref = useScrollReveal()
  if (education.length === 0) return null

  return (
    <section id="education" className="py-8 border-t border-line">
      <h2 className="text-sm font-medium uppercase tracking-wide text-ink-muted">
        Education
      </h2>

      <div ref={ref} className="reveal mt-6 space-y-6">
        {education.map((e, i) => (
          <div key={i} className="flex gap-4">
            {e.logo && (
              <img
                src={asset(e.logo)}
                alt={e.school}
                className="h-12 w-12 shrink-0 rounded-md border border-line object-cover"
              />
            )}
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-medium tracking-tight">{e.school}</h3>
                {e.year && (
                  <span className="shrink-0 text-sm text-ink-muted">
                    {e.year}
                  </span>
                )}
              </div>
              {e.degree && (
                <p className="mt-1 text-sm text-ink">{e.degree}</p>
              )}
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-muted">
                {e.specialization && (
                  <span>Specialization: {e.specialization}</span>
                )}
                {e.gpa && <span>GPA: {e.gpa}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
