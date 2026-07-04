import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import Container from '../components/Container.jsx'
import Button from '../components/Button.jsx'
import GlowBackground from '../components/GlowBackground.jsx'

function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden pb-24 pt-36 md:pt-44">
      <GlowBackground intensity="strong" />

      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col gap-7">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-off-white/15 bg-off-white/5 px-4 py-1.5 font-sans text-xs font-semibold uppercase tracking-widest text-accent-light"
          >
            <Sparkles size={14} />
            Sites e apps sob medida
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl uppercase leading-[1.08] text-off-white sm:text-5xl lg:text-6xl"
          >
            Tecnologia que faz
            <br />
            seu negócio <span className="text-accent-light">decolar</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-lg font-sans text-lg leading-relaxed text-off-white/70"
          >
            A Deklow transforma pequenos e médios negócios em marcas digitais de
            verdade — sites e aplicativos sob medida, entregues com agilidade e
            proximidade, para empreendedores que querem ir para o próximo nível.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <Button href="#contato" variant="primary">
              Vamos decolar
              <ArrowRight size={18} />
            </Button>
            <Button href="#servicos" variant="secondary">
              Ver serviços
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md"
        >
          {/* Composição gráfica ilustrativa — representa um site/app entregue pela Deklow */}
          <div className="rounded-2xl border border-off-white/10 bg-black-blue/60 p-3 shadow-2xl shadow-black-blue/50 backdrop-blur-sm">
            <div className="flex items-center gap-1.5 px-2 pb-3">
              <span className="h-2.5 w-2.5 rounded-full bg-off-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-off-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-off-white/20" />
            </div>
            <div className="space-y-3 rounded-xl bg-navy/80 p-5">
              <div className="h-3 w-2/3 rounded-full bg-accent-gradient" />
              <div className="h-2 w-full rounded-full bg-off-white/10" />
              <div className="h-2 w-5/6 rounded-full bg-off-white/10" />
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="h-20 rounded-lg bg-off-white/5" />
                <div className="h-20 rounded-lg bg-off-white/5" />
              </div>
              <div className="h-9 w-32 rounded-lg bg-accent-gradient" />
            </div>
          </div>

          <div className="absolute -right-6 -top-6 h-16 w-16 rounded-2xl bg-accent-gradient opacity-90 shadow-lg shadow-accent/30 md:h-20 md:w-20" />
        </motion.div>
      </Container>
    </section>
  )
}

export default Hero
