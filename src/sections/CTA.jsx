import { ArrowRight } from 'lucide-react'
import Container from '../components/Container.jsx'
import Button from '../components/Button.jsx'
import RevealOnScroll from '../components/RevealOnScroll.jsx'

function CTA() {
  return (
    <section id="contato" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 bg-accent-gradient opacity-90" aria-hidden="true" />
      <div className="absolute inset-0 bg-navy/30" aria-hidden="true" />

      <Container className="relative">
        <RevealOnScroll>
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
            <h2 className="font-display text-3xl uppercase leading-tight text-off-white sm:text-4xl md:text-5xl">
              Pronto para decolar?
            </h2>
            <p className="font-sans text-lg leading-relaxed text-off-white/90">
              Conte pra gente o momento do seu negócio. Em uma conversa, mostramos
              como um site ou app sob medida pode fazer ele decolar.
            </p>
            <Button
              href="mailto:contato@deklow.com.br"
              variant="secondary"
              className="mt-2 border-off-white/40 bg-off-white/10 hover:bg-off-white/20"
            >
              Falar com a Deklow
              <ArrowRight size={18} />
            </Button>
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  )
}

export default CTA
