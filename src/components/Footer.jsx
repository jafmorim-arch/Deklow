import { Mail, MessageCircle, Instagram, Linkedin } from 'lucide-react'
import Container from './Container.jsx'
import wordmark from '../assets/wordmark-dark.svg'

const NAV_LINKS = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Processo', href: '#processo' },
  { label: 'Contato', href: '#contato' },
]

// Dados de contato e redes sociais — placeholders até a definição dos canais oficiais.
const CONTACTS = [
  { icon: Mail, label: 'contato@deklow.com.br', href: 'mailto:contato@deklow.com.br' },
  { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/5500000000000' },
]

const SOCIALS = [
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com/deklow' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/company/deklow' },
]

function Footer() {
  return (
    <footer className="bg-black-blue">
      <Container className="grid gap-10 py-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <img src={wordmark} alt="Deklow" className="h-8 w-auto" />
          <p className="max-w-xs font-sans text-sm leading-relaxed text-off-white/60">
            Tecnologia sob medida para empreendedores que querem decolar para o próximo nível.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-sans text-sm font-semibold uppercase tracking-wider text-off-white/50">
            Navegação
          </span>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-sm text-off-white/70 transition-colors hover:text-off-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-sans text-sm font-semibold uppercase tracking-wider text-off-white/50">
            Contato
          </span>
          {CONTACTS.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              className="flex items-center gap-2 font-sans text-sm text-off-white/70 transition-colors hover:text-off-white"
            >
              <Icon size={16} className="text-accent-light" />
              {label}
            </a>
          ))}
          <div className="mt-2 flex gap-4">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="text-off-white/60 transition-colors hover:text-off-white"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </Container>

      <div className="border-t border-off-white/10 py-6">
        <Container>
          <p className="text-center font-sans text-xs text-off-white/40">
            © {new Date().getFullYear()} Deklow. Todos os direitos reservados.
          </p>
        </Container>
      </div>
    </footer>
  )
}

export default Footer
