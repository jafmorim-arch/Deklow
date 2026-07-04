import SectionHeading from '../components/SectionHeading.jsx'
import RevealOnScroll from '../components/RevealOnScroll.jsx'
import { processSteps } from '../data/content.js'

function Process() {
  return (
    <section id="processo" className="bg-navy py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Como funciona"
          title="Do primeiro papo ao site no ar."
          description="Um processo enxuto, pensado para quem não tem tempo a perder — nem paciência para burocracia."
          align="center"
          light
        />

        <div className="relative mt-16 grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-6">
          {/* Linha decorativa conectando os passos, visível a partir de telas grandes */}
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-brand-end/40 to-transparent lg:block" />

          {processSteps.map((step, index) => (
            <RevealOnScroll key={step.number} delay={index * 0.12} className="relative">
              <div className="flex flex-col gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-gradient font-display text-base text-off-white">
                  {step.number}
                </span>
                <h3 className="font-display text-lg uppercase text-off-white">{step.title}</h3>
                <p className="font-sans text-sm leading-relaxed text-off-white/65">
                  {step.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process
