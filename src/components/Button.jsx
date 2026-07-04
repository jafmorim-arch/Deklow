// Botão de ação padrão do site. `primary` usa o gradiente da marca (reservado a elementos de destaque).
function Button({ children, href = '#contato', variant = 'primary', className = '', ...props }) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-sans font-semibold text-sm sm:text-base transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]'

  const variants = {
    primary: 'bg-brand-gradient text-off-white shadow-glow hover:brightness-110',
    secondary: 'border border-off-white/25 text-off-white hover:bg-off-white/10',
    dark: 'bg-navy text-off-white hover:bg-navy/80',
  }

  return (
    <a href={href} className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </a>
  )
}

export default Button
