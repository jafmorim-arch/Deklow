import { AtSign, Link2, Mail, MessageCircle } from 'lucide-react'
import Logo from './Logo.jsx'
import { navLinks, contactInfo } from '../data/content.js'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-black-blue">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <div className="flex max-w-sm flex-col gap-4">
            <Logo />
            <p className="font-sans text-sm text-off-white/60">
              Sites e aplicativos sob medida para empreendedores que querem uma marca digital de verdade.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-sans text-sm font-semibold uppercase tracking-wide text-off-white/50">
              Navegação
            </span>
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="font-sans text-sm text-off-white/70 hover:text-off-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-sans text-sm font-semibold uppercase tracking-wide text-off-white/50">
              Contato
            </span>
            <ul className="flex flex-col gap-3">
              <li className="flex items-center gap-2 font-sans text-sm text-off-white/70">
                <Mail size={16} className="text-brand-end" />
                {contactInfo.email}
              </li>
              <li className="flex items-center gap-2 font-sans text-sm text-off-white/70">
                <MessageCircle size={16} className="text-brand-end" />
                {contactInfo.whatsapp}
              </li>
              <li className="flex items-center gap-2 font-sans text-sm text-off-white/70">
                <AtSign size={16} className="text-brand-end" />
                {contactInfo.instagram}
              </li>
              <li className="flex items-center gap-2 font-sans text-sm text-off-white/70">
                <Link2 size={16} className="text-brand-end" />
                {contactInfo.linkedin}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse items-center justify-between gap-4 border-t border-off-white/10 pt-6 md:flex-row">
          <p className="font-sans text-xs text-off-white/40">
            © {year} Deklow. Todos os direitos reservados.
          </p>
          <p className="font-sans text-xs text-off-white/40">Tecnologia que faz seu negócio decolar.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
