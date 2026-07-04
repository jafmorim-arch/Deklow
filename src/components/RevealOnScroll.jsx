import { motion } from 'framer-motion'

// Wrapper genérico de scroll-reveal (fade-in + leve translação) usado nos cards e blocos de conteúdo.
function RevealOnScroll({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: 'easeOut', delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default RevealOnScroll
