# Deklow

Site institucional (one-page) da Deklow — empresa que desenvolve sites e aplicativos
inteligentes sob medida para empreendedores e pequenas/médias empresas.

## Stack

- [Vite](https://vitejs.dev/) + [React](https://react.dev/) (JavaScript)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Router DOM](https://reactrouter.com/)
- [Framer Motion](https://www.framer.com/motion/) (animações e scroll reveal)
- [lucide-react](https://lucide.dev/) (ícones)

## Rodando localmente

```bash
npm install
npm run dev
```

O site fica disponível em `http://localhost:5173`.

Para gerar o build de produção:

```bash
npm run build
npm run preview   # serve o build gerado em dist/, para conferência local
```

## Estrutura de pastas

```
├── index.html              # SEO, meta tags, fontes (Archivo Black + Inter)
├── public/
│   ├── favicon.svg
│   └── og-image.svg        # imagem de compartilhamento (Open Graph / Twitter)
├── src/
│   ├── main.jsx             # bootstrap da aplicação (React Router)
│   ├── App.jsx              # rotas
│   ├── index.css            # diretivas Tailwind + estilos globais
│   ├── data/
│   │   └── content.js       # textos e listas de conteúdo (nav, serviços, pilares,
│   │                         # processo, depoimentos, contato) — editar aqui para
│   │                         # atualizar textos sem tocar nos componentes
│   ├── components/          # peças de UI reutilizáveis
│   │   ├── Logo.jsx
│   │   ├── Button.jsx
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── RevealOnScroll.jsx
│   │   └── Icon.jsx
│   ├── sections/             # seções da landing page
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Differentiators.jsx
│   │   ├── Process.jsx
│   │   ├── Testimonials.jsx  # depoimentos placeholder — substituir por conteúdo real
│   │   └── FinalCTA.jsx
│   └── pages/
│       └── Home.jsx          # monta Header + seções + Footer
├── tailwind.config.js         # paleta de cores e fontes da marca
└── postcss.config.js
```

## Identidade visual

Cores e fontes configuradas em `tailwind.config.js`:

| Token | Hex | Uso |
|---|---|---|
| `navy` | `#0B1130` | fundo principal |
| `black-blue` | `#06070C` | fundo mais escuro / footer |
| `off-white` | `#F5F6FA` | texto sobre fundo escuro |
| `brand-start` → `brand-end` | `#1B2A8C` → `#5B7CFF` | gradiente do símbolo (glows, ícones, botões primários — nunca no wordmark) |

Fontes: **Archivo Black** para o wordmark e títulos (H1/H2), **Inter** para todo o
restante do texto. Ambas são carregadas via Google Fonts em `index.html`.

## Conteúdo pendente

- Os depoimentos em `src/sections/Testimonials.jsx` / `src/data/content.js` são
  placeholders — substituir por casos reais de clientes.
- Os dados de contato em `src/data/content.js` (`contactInfo`) usam valores de
  exemplo — atualizar com e-mail, WhatsApp e redes sociais reais.
