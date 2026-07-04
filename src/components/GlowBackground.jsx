/**
 * Decorative gradient glow blobs. Used behind hero/CTA content only —
 * never applied to the wordmark, per brand usage rules (brand/BRAND.md).
 */
function GlowBackground({ className = '', intensity = 'default' }) {
  const opacity = intensity === 'strong' ? 'opacity-80' : 'opacity-40'

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div
        className={`absolute -top-40 right-[-10%] h-[32rem] w-[32rem] rounded-full bg-glow-radial blur-3xl ${opacity}`}
      />
      <div
        className={`absolute bottom-[-20%] left-[-10%] h-[28rem] w-[28rem] rounded-full bg-glow-radial blur-3xl ${opacity}`}
      />
    </div>
  )
}

export default GlowBackground
