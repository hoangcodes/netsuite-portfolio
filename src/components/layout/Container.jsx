/**
 * Centered single-column reading container.
 * Width is driven by the --max-width-content token.
 */
export default function Container({ children, className = '' }) {
  return (
    <div
      className={`mx-auto w-full max-w-content px-6 sm:px-8 ${className}`}
    >
      {children}
    </div>
  )
}
