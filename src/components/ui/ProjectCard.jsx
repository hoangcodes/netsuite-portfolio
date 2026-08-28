import { useScrollReveal } from '@/hooks/useScrollReveal.js'
import { asset } from '@/lib/asset.js'

/**
 * A project entry, uzu.works style: a small bold caption above a
 * subtle card. Inside the card, the preview image is full-bleed on the
 * left (~40% width) and the right holds an icon + bold name and a
 * one-line description, vertically centered. A missing image leaves a
 * neutral block. The card becomes a link when `href` is provided.
 */
export default function ProjectCard({ project }) {
  const ref = useScrollReveal()
  const { label, name, description, icon, image, href } = project

  const Wrapper = href ? 'a' : 'div'
  const wrapperProps = href
    ? { href, target: '_blank', rel: 'noreferrer noopener' }
    : {}

  return (
    <div ref={ref} className="reveal">
      {label && (
        <p className="mb-2 text-sm font-semibold text-ink">{label}</p>
      )}

      <Wrapper
        {...wrapperProps}
        className="group flex h-36 cursor-pointer overflow-hidden rounded-xl border border-line bg-surface-muted transition-colors hover:bg-surface-hover sm:h-44"
      >
        {/* Image, full-bleed on the left. Neutral block if it's missing. */}
        <div className="w-2/5 shrink-0 bg-surface">
          {image && (
            <img
              src={asset(image)}
              alt={name}
              loading="lazy"
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
          )}
        </div>

        {/* Text, vertically centered. */}
        <div className="min-w-0 flex-1 self-center p-4 sm:p-5">
          <div className="flex items-center gap-2">
            {icon ? (
              <img
                src={asset(icon)}
                alt=""
                className="h-5 w-5 shrink-0 rounded"
              />
            ) : (
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-surface text-[11px] font-semibold text-ink-muted">
                {name.charAt(0)}
              </span>
            )}
            <h3 className="truncate font-semibold tracking-tight">
              {name}
            </h3>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
            {description}
          </p>
        </div>
      </Wrapper>
    </div>
  )
}
