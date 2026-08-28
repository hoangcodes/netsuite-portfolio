import { bio } from '@/data/bio.js'
import { links } from '@/data/links.js'
import { asset } from '@/lib/asset.js'
import SocialLink from '@/components/ui/SocialLink.jsx'

export default function Hero() {
  return (
    <section id="top" className="pt-6 pb-8 sm:pt-8">
      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
        <img
          src={asset(bio.avatar)}
          alt={bio.name}
          className="h-40 w-40 shrink-0 rounded-full border border-line object-cover sm:h-48 sm:w-48"
          onError={(e) => {
            e.currentTarget.style.visibility = 'hidden'
          }}
        />
        <div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {bio.name}
          </h1>
          {bio.location && (
            <p className="mt-1 text-ink-muted">{bio.location}</p>
          )}
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {links.map((link) => (
              <SocialLink key={link.label} {...link} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
