/**
 * A single external/contact link. mailto: links open in place;
 * http links open in a new tab.
 */
export default function SocialLink({ label, href }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      {...(external
        ? { target: '_blank', rel: 'noreferrer noopener' }
        : {})}
      className="text-ink-muted underline decoration-line hover:text-accent hover:decoration-accent transition-colors"
    >
      {label}
    </a>
  )
}
