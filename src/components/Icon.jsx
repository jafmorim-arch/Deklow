import {
  Globe,
  Zap,
  Smartphone,
  Cog,
  Ruler,
  Rocket,
  Handshake,
  TrendingUp,
} from 'lucide-react'

// Mapa central de ícones usados nos cards de conteúdo (services, pillars),
// permitindo referenciar o ícone pelo nome nos dados em vez de importar componentes soltos.
const icons = {
  Globe,
  Zap,
  Smartphone,
  Cog,
  Ruler,
  Rocket,
  Handshake,
  TrendingUp,
}

function Icon({ name, ...props }) {
  const LucideIcon = icons[name]
  if (!LucideIcon) return null
  return <LucideIcon {...props} />
}

export default Icon
