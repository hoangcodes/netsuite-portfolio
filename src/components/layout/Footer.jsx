import Container from '@/components/layout/Container.jsx'
import { links } from '@/data/links.js'
import { bio } from '@/data/bio.js'
import SocialLink from '@/components/ui/SocialLink.jsx'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer id="contact" className="border-t border-line py-12">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {links.map((link) => (
              <SocialLink key={link.label} {...link} />
            ))}
          </div>
          <p className="text-sm text-ink-muted">
            © {year} {bio.name}
          </p>
        </div>
      </Container>
    </footer>
  )
}
