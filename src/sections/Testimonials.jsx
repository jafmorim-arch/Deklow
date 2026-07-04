import { Quote } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import RevealOnScroll from '../components/RevealOnScroll.jsx'
import { testimonials } from '../data/content.js'

// Seção preparada para receber depoimentos reais de clientes.
// Os cards abaixo usam conteúdo placeholder — substituir por casos reais assim que disponíveis.
function Testimonials() {
  return (
    <section className="bg-off-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Quem confia na Deklow"
          title="Resultado que fala por quem já decolou."
          align="center"
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <RevealOnScroll key={testimonial.name + index} delay={index * 0.1}>
              <div className="flex h-full flex-col gap-6 rounded-2xl border border-navy/10 bg-white p-8 shadow-sm">
                <Quote className="text-brand-end" size={28} />
                <p className="flex-1 font-sans text-base leading-relaxed text-navy/75">
                  “{testimonial.quote}”
                </p>
                <div>
                  <p className="font-sans text-sm font-semibold text-navy">{testimonial.name}</p>
                  <p className="font-sans text-xs text-navy/50">{testimonial.role}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
