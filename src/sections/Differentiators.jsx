import SectionHeading from '../components/SectionHeading.jsx'
import RevealOnScroll from '../components/RevealOnScroll.jsx'
import Icon from '../components/Icon.jsx'
import { pillars } from '../data/content.js'

function Differentiators() {
  return (
    <section id="diferenciais" className="bg-off-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Diferenciais"
          title="Os quatro pilares por trás de cada entrega."
          align="center"
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, index) => (
            <RevealOnScroll key={pillar.title} delay={index * 0.1}>
              <div className="h-full rounded-2xl border border-navy/10 bg-white/60 p-7 text-center shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                <span className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-off-white">
                  <Icon name={pillar.icon} size={22} />
                </span>
                <h3 className="mb-2 font-display text-lg uppercase text-navy">{pillar.title}</h3>
                <p className="font-sans text-sm leading-relaxed text-navy/65">{pillar.description}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Differentiators
