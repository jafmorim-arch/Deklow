// Wordmark da Deklow: sempre em cor sólida (nunca em gradiente).
// O selo/ícone ao lado é o único elemento autorizado a usar o gradiente da marca.
function Logo({ variant = 'light', className = '' }) {
  const wordmarkColor = variant === 'light' ? 'text-off-white' : 'text-navy'

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-gradient text-sm font-display text-off-white">
        D
      </span>
      <span className={`font-display text-lg uppercase tracking-tight ${wordmarkColor}`}>
        Deklow
      </span>
    </div>
  )
}

export default Logo
