import { Ruler, Gauge, Users, TrendingUp } from 'lucide-react'
import Container from '../components/Container.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import RevealOnScroll from '../components/RevealOnScroll.jsx'

const PILLARS = [
  {
    icon: Ruler,
    title: 'Sob medida',
    description: 'Nada de template genérico. Cada projeto nasce do seu negócio, não de um molde pronto.',
  },
  {
    icon: Gauge,
    title: 'Agilidade',
    description: 'Sem a burocracia de agência grande. Do briefing ao ar, no ritmo que o seu negócio precisa.',
  },
  {
    icon: Users,
    title: 'Proximidade',
    description: 'Você fala direto com quem constrói. Sem fila de suporte, sem intermediário.',
  },
  {
    icon: TrendingUp,
    title: 'Resultado',
    description: 'O objetivo é captar clientes, vender mais e profissionalizar sua marca — não só "ter um site".',
  },
]

function Differentials() {
  return (
    <section id="diferenciais" className="relative py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Diferenciais"
          title="Por que empreendedores escolhem a Deklow"
          align="center"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ icon: Icon, title, description }, index) => (
            <RevealOnScroll key={title} delay={index * 0.08}>
              <div className="flex h-full flex-col items-center gap-4 rounded-xl2 border border-off-white/10 bg-off-white/[0.03] p-7 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/30 bg-accent/10">
                  <Icon size={22} className="text-accent-light" />
                </div>
                <h3 className="font-sans text-lg font-semibold text-off-white">{title}</h3>
                <p className="font-sans text-sm leading-relaxed text-off-white/65">{description}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Differentials
