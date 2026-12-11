# Rumu Studio — site novo

Site em Next.js, pronto para o Vercel (mesmo sistema do site anterior).

## Estrutura

| Página | Endereço |
|---|---|
| Início | `/` |
| Serviços (lista) | `/servicos` |
| Página de cada serviço | `/servicos/renders-interiores`, `/servicos/renders-exteriores`, `/servicos/videos-promocionais`, `/servicos/plantas-humanizadas`, `/servicos/renders-360-visitas-virtuais`, `/servicos/websites-imobiliarios` |
| Portfólio com filtros | `/portfolio` |
| Fotomontagem | `/servicos/fotomontagem` |
| Sobre | `/sobre` |
| Contacto / orçamento | `/contacto` |

Os endereços antigos (`/about`, `/contact`, `/gallery`) redirecionam automaticamente para os novos, para não perder posição no Google.

## Onde alterar o conteúdo

- `lib/site.ts` — email, telefone, WhatsApp, redes sociais, domínio, vídeos
- `lib/services.ts` — textos, perguntas frequentes e imagens de cada serviço
- `lib/projects.ts` — lista de imagens do portfólio (categoria e descrição)
- `lib/method.ts` — as 5 fases da metodologia, o que o cliente deve enviar e as condições (sem preços)
- `public/projetos/` — as imagens (já otimizadas e com nomes descritivos)
- `public/clay/` — os renders clay usados nos comparadores "clay → render final". Se tiver os clays reais dos projetos, substitua estes ficheiros mantendo o nome.

## Identidade

Cores e letras do portefólio: fundo #FFE4AD, preto #141414, salmão #E2866C (rondas de correção).
Títulos em Cabinet Grotesk Black (carregada da Fontshare), texto em Satoshi.

Para adicionar um projeto: coloque a imagem em `public/projetos/` e acrescente uma linha em `lib/projects.ts`
com a categoria (`int`, `ext` ou `aer`), uma descrição do que se vê, e a largura/altura em píxeis.

## Publicar no Vercel

1. Envie esta pasta para o GitHub (substituindo o conteúdo do repositório atual).
2. O Vercel publica sozinho. Confirme em *Settings → Environment Variables* que existe `RESEND_API_KEY`.
   Opcional: `CONTACT_TO` com o email que recebe os pedidos de orçamento.
3. Depois de publicado, no Google Search Console envie o sitemap: `https://www.rumustudio.pt/sitemap.xml`

## Testar no computador

```
npm install
npm run dev
```
e abra http://localhost:3000

## Ficheiros do site antigo que pode apagar

Já não são usados (foram esvaziados para não interferirem):
`app/ClientLayout.tsx`, `app/HomeContent.tsx`, `app/about/`, `app/contact/`, `app/gallery/`, `app/components/`,
`public/img1.jpg` … `public/img58.jpg`, `public/video*.mp4`, `public/AnimacaoLogo.json`, `public/N4_Post - Atalho.lnk`,
`public/esbocos/` (substituída por `public/clay/`), `server.js`, `tailwind.config.ts`, `eslint.config.mjs`, `declarations.d.ts`.
A cópia do código antigo está em `_site_antigo.zip`.

## Versão 4 (referência: MIR, Brick Visual, Binyan, The Boundary, Beauty and the Bit)

- Fundo escuro quente (grafite #1B1A17) para os renders sobressaírem; a manteiga da marca (#FFE4AD) fica para o botão "Pedir proposta" e para a secção de contacto.
- Títulos em Cabinet Grotesk 500 (minúsculas), texto em Satoshi.
- Página inicial: sequência de renders em ecrã inteiro (escolha as imagens em `app/page.tsx`, constante `reel`), projeto em destaque, portefólio em grelha editorial (`selected` + `tiles`), serviços, processo, clientes, perguntas e contacto.
- Menu: Projetos, Serviços, Processo, Estúdio, Contacto (em `lib/site.ts`).
- A versão anterior está em `_site_v3.zip`.
