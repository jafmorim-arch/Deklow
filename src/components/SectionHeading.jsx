import { motion } from 'framer-motion'

// Cabeçalho padrão de seção: rótulo pequeno + título em Archivo Black.
function SectionHeading({ eyebrow, title, description, align = 'left', light = false }) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`flex max-w-2xl flex-col gap-4 ${alignment}`}
    >
      {eyebrow && (
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-end">
          {eyebrow}
        </span>
      )}
      <h2 className={`font-display text-3xl uppercase leading-tight sm:text-4xl md:text-5xl ${light ? 'text-off-white' : 'text-navy'}`}>
        {title}
      </h2>
      {description && (
        <p className={`font-sans text-base sm:text-lg ${light ? 'text-off-white/70' : 'text-navy/70'}`}>
          {description}
        </p>
      )}
    </motion.div>
  )
}

export default SectionHeading
