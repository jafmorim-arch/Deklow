# Deklow

Site institucional da Deklow — sites e aplicativos sob medida para
empreendedores e pequenas/médias empresas. Landing page única (one-page),
construída com Vite + React.

## Stack

- **Vite + React** (JavaScript)
- **Tailwind CSS** — paleta e tipografia da marca configuradas em `tailwind.config.js`
- **React Router DOM**
- **Framer Motion** — scroll reveal e microinterações
- **lucide-react** — ícones

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

Para gerar o build de produção:

```bash
npm run build
npm run preview   # opcional, serve o build localmente
```

## Estrutura de pastas

```
index.html               fontes, SEO e meta tags
tailwind.config.js        cores (navy, black-blue, off-white, accent) e fontes (Archivo Black, Inter)
src/
  main.jsx                bootstrap do React + BrowserRouter
  App.jsx                 rotas
  index.css               estilos globais/Tailwind
  assets/                 logos SVG (wordmark e ícone, versões dark/light)
  components/              Header, Footer, Button, Container, SectionHeading,
                            RevealOnScroll (wrapper de animação de scroll),
                            GlowBackground (glows decorativos em gradiente)
  sections/                Hero, About, Services, Differentials, Process,
                            Testimonials, CTA — uma seção por bloco da página
  pages/
    Home.jsx               monta todas as seções na ordem final
brand/                     identidade visual (BRAND.md, showcase.html)
assets/logo/                arquivos-fonte dos logos (SVG)
```

## Notas

- Os depoimentos em `src/sections/Testimonials.jsx` são placeholders fictícios,
  marcados com comentário no código, prontos para receber conteúdo real.
- Os dados de contato/redes sociais no rodapé (`src/components/Footer.jsx`)
  também são placeholders até a definição dos canais oficiais.
