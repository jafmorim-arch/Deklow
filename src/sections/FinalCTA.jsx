import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Button from '../components/Button.jsx'

function FinalCTA() {
  return (
    <section id="contato" className="relative overflow-hidden bg-black-blue py-24">
      {/* Gradiente de marca em maior intensidade, reservado para o CTA final */}
      <div className="absolute inset-0 bg-brand-gradient opacity-90" />
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-off-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-black-blue/30 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center lg:px-10"
      >
        <h2 className="font-display text-3xl uppercase leading-tight text-off-white sm:text-4xl md:text-5xl">
          Seu negócio pronto para decolar.
        </h2>
        <p className="max-w-xl font-sans text-lg text-off-white/85">
          Fale com a gente hoje e descubra como um site ou aplicativo sob medida pode
          profissionalizar sua marca e trazer mais clientes.
        </p>
        <Button href="mailto:contato@deklow.com" variant="dark" className="mt-2">
          Vamos decolar <ArrowRight size={18} />
        </Button>
      </motion.div>
    </section>
  )
}

export default FinalCTA
