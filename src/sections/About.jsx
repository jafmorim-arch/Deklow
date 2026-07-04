import { Rocket } from 'lucide-react'
import Container from '../components/Container.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import RevealOnScroll from '../components/RevealOnScroll.jsx'

function About() {
  return (
    <section id="sobre" className="relative py-24 md:py-32">
      <Container className="grid gap-16 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <SectionHeading
          eyebrow="Sobre a Deklow"
          title="Decolar não é um nome bonito. É a promessa."
          subtitle="Deklow vem de 'decolar' — a ideia de tirar o seu negócio do papel, do improviso, do estágio inicial, e colocar no ar uma marca digital que representa o tamanho que você quer alcançar."
        />

        <RevealOnScroll delay={0.15}>
          <div className="relative rounded-xl2 border border-off-white/10 bg-off-white/[0.03] p-8 md:p-10">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-gradient">
              <Rocket size={22} className="text-off-white" />
            </div>
            <p className="mb-5 font-sans text-base leading-relaxed text-off-white/75">
              Diferente de uma agência tradicional, a Deklow trabalha perto de quem
              constrói o negócio de verdade: você fala direto com quem escreve o
              código, sem intermediários, sem fila de suporte.
            </p>
            <p className="font-sans text-base leading-relaxed text-off-white/75">
              Cada projeto é feito sob medida para o seu momento — nada de
              template genérico. O objetivo nunca é só "entregar um site":
              é te dar uma ferramenta que capta clientes, vende e profissionaliza
              sua marca desde o primeiro acesso.
            </p>
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  )
}

export default About
