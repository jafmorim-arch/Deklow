import Container from '../components/Container.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import RevealOnScroll from '../components/RevealOnScroll.jsx'

const STEPS = [
  {
    number: '01',
    title: 'Diagnóstico',
    description: 'Entendemos seu negócio, seu público e o que realmente precisa sair do papel.',
  },
  {
    number: '02',
    title: 'Proposta sob medida',
    description: 'Definimos escopo, prazo e investimento — claro, sem letra miúda.',
  },
  {
    number: '03',
    title: 'Desenvolvimento ágil',
    description: 'Construção com entregas parciais, para você acompanhar cada etapa de perto.',
  },
  {
    number: '04',
    title: 'Entrega e acompanhamento',
    description: 'Site ou app no ar, com suporte próximo depois do lançamento — não sumimos.',
  },
]

function Process() {
  return (
    <section id="processo" className="relative py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Como funciona"
          title="Do diagnóstico ao pouso certo, sem enrolação"
          align="center"
        />

        <div className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-off-white/10 md:block" />

          {STEPS.map((step, index) => (
            <RevealOnScroll key={step.number} delay={index * 0.1}>
              <div className="relative flex flex-col gap-4">
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-accent-gradient font-display text-sm text-off-white">
                  {step.number}
                </div>
                <h3 className="font-sans text-lg font-semibold text-off-white">{step.title}</h3>
                <p className="font-sans text-sm leading-relaxed text-off-white/65">{step.description}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Process
