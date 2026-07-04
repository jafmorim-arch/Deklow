const base =
  'inline-flex items-center justify-center gap-2 rounded-xl2 px-6 py-3 font-sans font-semibold text-sm md:text-base transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-light focus-visible:ring-offset-2 focus-visible:ring-offset-navy'

const variants = {
  primary: 'bg-accent-gradient text-off-white shadow-lg shadow-accent/20 hover:shadow-accent/30',
  secondary: 'border border-off-white/25 text-off-white hover:border-off-white/60 hover:bg-off-white/5',
  ghost: 'text-off-white/90 hover:text-off-white',
}

function Button({ as = 'a', href, variant = 'primary', className = '', children, ...props }) {
  const Component = as
  return (
    <Component
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}

export default Button
