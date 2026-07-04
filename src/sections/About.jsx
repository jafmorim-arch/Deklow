import { PlaneTakeoff } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import RevealOnScroll from '../components/RevealOnScroll.jsx'

function About() {
  return (
    <section id="sobre" className="bg-off-white py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-[1fr_1.1fr] lg:px-10">
        <SectionHeading
          eyebrow="Sobre a Deklow"
          title="O nome vem de decolar."
          description="E é exatamente essa a ideia: dar ao empreendedor a estrutura digital que tira o negócio do estágio inicial e coloca ele no ar — pronto para voar."
        />

        <div className="flex flex-col gap-8">
          <RevealOnScroll delay={0.1}>
            <div className="flex items-start gap-4">
              <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-off-white">
                <PlaneTakeoff size={20} />
              </span>
              <p className="font-sans text-base leading-relaxed text-navy/80 sm:text-lg">
                A Deklow transforma pequenos e médios negócios em marcas digitais de verdade —
                sites e aplicativos sob medida, entregues com agilidade e proximidade, para
                empreendedores que querem ir para o próximo nível.
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.2}>
            <p className="font-sans text-base leading-relaxed text-navy/70 sm:text-lg">
              Diferente de uma agência tradicional, aqui não existe fila de suporte nem processo
              engessado. Você fala direto com quem constrói o seu projeto, do primeiro diagnóstico
              até o dia em que o site ou aplicativo entra no ar — e depois dele também.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.3}>
            <p className="font-sans text-base leading-relaxed text-navy/70 sm:text-lg">
              Nada de template genérico igual ao do concorrente. Cada projeto é pensado a partir
              do seu negócio, do seu momento e do resultado que você precisa alcançar.
            </p>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  )
}

export default About
