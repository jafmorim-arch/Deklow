import SectionHeading from '../components/SectionHeading.jsx'
import RevealOnScroll from '../components/RevealOnScroll.jsx'
import Icon from '../components/Icon.jsx'
import { services } from '../data/content.js'

function Services() {
  return (
    <section id="servicos" className="bg-navy py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Serviços"
          title="Feito para o seu negócio, não para um catálogo."
          description="Cada frente de trabalho existe para resolver um problema real de quem precisa vender mais e parecer maior do que é."
          align="center"
          light
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {services.map((service, index) => (
            <RevealOnScroll key={service.title} delay={index * 0.1}>
              <div className="group h-full rounded-2xl border border-off-white/10 bg-black-blue/40 p-8 transition-colors duration-300 hover:border-brand-end/40 hover:bg-black-blue/70">
                <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-off-white transition-transform duration-300 group-hover:scale-110">
                  <Icon name={service.icon} size={22} />
                </span>
                <h3 className="mb-3 font-display text-xl uppercase text-off-white">
                  {service.title}
                </h3>
                <p className="font-sans text-sm leading-relaxed text-off-white/65 sm:text-base">
                  {service.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
