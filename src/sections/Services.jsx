import { Globe, Zap, Smartphone, Settings2 } from 'lucide-react'
import Container from '../components/Container.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import RevealOnScroll from '../components/RevealOnScroll.jsx'

const SERVICES = [
  {
    icon: Globe,
    title: 'Sites institucionais',
    description:
      'Presença digital profissional que apresenta seu negócio, passa credibilidade e converte visitantes em contato.',
  },
  {
    icon: Zap,
    title: 'Landing pages',
    description:
      'Páginas focadas em conversão para campanhas, lançamentos e ofertas — rápidas de entregar, feitas para vender.',
  },
  {
    icon: Smartphone,
    title: 'Aplicativos web e mobile',
    description:
      'Apps sob medida para o seu modelo de negócio, do zero ao lançamento, pensados para o dia a dia do seu cliente.',
  },
  {
    icon: Settings2,
    title: 'Sistemas internos e automação',
    description:
      'Ferramentas que organizam processos, eliminam retrabalho e dão tempo de volta para você tocar o negócio.',
  },
]

function Services() {
  return (
    <section id="servicos" className="relative py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Serviços"
          title="O que a Deklow constrói para você"
          subtitle="Cada solução é desenhada em volta do seu negócio — não o contrário."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map(({ icon: Icon, title, description }, index) => (
            <RevealOnScroll key={title} delay={index * 0.08}>
              <div className="group h-full rounded-xl2 border border-off-white/10 bg-off-white/[0.03] p-7 transition-colors duration-300 hover:border-accent/40 hover:bg-off-white/[0.05]">
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-gradient transition-transform duration-300 group-hover:scale-110">
                  <Icon size={20} className="text-off-white" />
                </div>
                <h3 className="mb-3 font-sans text-lg font-semibold text-off-white">{title}</h3>
                <p className="font-sans text-sm leading-relaxed text-off-white/65">{description}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Services
