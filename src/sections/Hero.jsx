import { motion } from 'framer-motion'
import { ArrowRight, LayoutDashboard } from 'lucide-react'
import Button from '../components/Button.jsx'

function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-navy pt-28 pb-20"
    >
      {/* Glow decorativo do gradiente da marca — nunca aplicado ao texto do wordmark */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-brand-gradient-radial blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-brand-gradient-radial opacity-40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="flex flex-col gap-6"
        >
          <span className="w-fit rounded-full border border-brand-end/30 bg-brand-end/10 px-4 py-1.5 font-sans text-xs font-semibold uppercase tracking-widest text-brand-end">
            Sites & apps sob medida
          </span>

          <h1 className="font-display text-4xl uppercase leading-[1.1] text-off-white sm:text-5xl md:text-6xl">
            Tecnologia que faz
            <br />
            seu negócio decolar.
          </h1>

          <p className="max-w-lg font-sans text-lg text-off-white/70">
            A Deklow transforma pequenos e médios negócios em marcas digitais de verdade —
            sites e aplicativos sob medida, entregues com agilidade e proximidade, para
            empreendedores que querem ir para o próximo nível.
          </p>

          <div className="flex flex-col gap-4 pt-2 sm:flex-row">
            <Button href="#contato">
              Vamos decolar <ArrowRight size={18} />
            </Button>
            <Button href="#servicos" variant="secondary">
              Ver serviços
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="relative mx-auto w-full max-w-md"
        >
          {/* Composição gráfica ilustrativa representando um mockup de site/app */}
          <div className="relative rounded-2xl border border-off-white/10 bg-black-blue/60 p-3 shadow-2xl shadow-black/40 backdrop-blur-sm">
            <div className="flex items-center gap-1.5 px-2 pb-3">
              <span className="h-2.5 w-2.5 rounded-full bg-off-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-off-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-off-white/20" />
            </div>
            <div className="rounded-xl bg-navy p-6">
              <div className="mb-6 flex items-center justify-between">
                <div className="h-8 w-8 rounded-lg bg-brand-gradient" />
                <LayoutDashboard className="text-off-white/30" size={20} />
              </div>
              <div className="mb-3 h-4 w-3/4 rounded bg-off-white/15" />
              <div className="mb-6 h-3 w-1/2 rounded bg-off-white/10" />
              <div className="grid grid-cols-2 gap-3">
                <div className="h-20 rounded-lg bg-brand-gradient opacity-90" />
                <div className="h-20 rounded-lg border border-off-white/10 bg-off-white/5" />
              </div>
              <div className="mt-4 h-9 w-2/5 rounded-lg bg-brand-gradient" />
            </div>
          </div>

          <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-2xl bg-brand-gradient opacity-90 shadow-glow sm:-left-10" />
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
