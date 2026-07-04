import { Quote } from 'lucide-react'
import Container from '../components/Container.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import RevealOnScroll from '../components/RevealOnScroll.jsx'

// Depoimentos placeholder — substituir por conteúdo real de clientes assim que disponível.
const TESTIMONIALS = [
  {
    quote:
      'A Deklow entendeu meu negócio em uma conversa. O site ficou pronto no prazo e já trouxe os primeiros clientes na primeira semana.',
    name: 'Marina Alves',
    role: 'Fundadora, Estúdio Marina Alves',
  },
  {
    quote:
      'Falo direto com quem desenvolve, sem burocracia. Isso muda tudo quando você precisa de agilidade no dia a dia.',
    name: 'Carlos Eduardo',
    role: 'Sócio, Distribuidora CE',
  },
  {
    quote:
      'O aplicativo que a Deklow construiu organizou processos que eu resolvia manualmente. Ganhei tempo para focar no que importa.',
    name: 'Juliana Ramos',
    role: 'CEO, Ramos Consultoria',
  },
]

function Testimonials() {
  return (
    <section id="depoimentos" className="relative py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Quem já decolou"
          title="Resultado contado por quem viveu"
          align="center"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map(({ quote, name, role }, index) => (
            <RevealOnScroll key={name} delay={index * 0.1}>
              <div className="flex h-full flex-col gap-6 rounded-xl2 border border-off-white/10 bg-off-white/[0.03] p-8">
                <Quote size={28} className="text-accent-light" />
                <p className="flex-1 font-sans text-base leading-relaxed text-off-white/80">
                  "{quote}"
                </p>
                <div>
                  <p className="font-sans text-sm font-semibold text-off-white">{name}</p>
                  <p className="font-sans text-xs text-off-white/50">{role}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Testimonials
