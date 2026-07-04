import RevealOnScroll from './RevealOnScroll.jsx'

function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'

  return (
    <RevealOnScroll>
      <div className={`flex max-w-2xl flex-col gap-4 ${alignment}`}>
        {eyebrow && (
          <span className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-accent-light">
            {eyebrow}
          </span>
        )}
        <h2 className="font-display text-3xl uppercase leading-tight text-off-white md:text-4xl lg:text-5xl">
          {title}
        </h2>
        {subtitle && (
          <p className="font-sans text-base leading-relaxed text-off-white/70 md:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </RevealOnScroll>
  )
}

export default SectionHeading
