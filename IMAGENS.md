# Imagens nas postagens — Pipeline Finance

## Notícias: com capa

As notícias usam imagem de capa. Salve a imagem em `public/images/news/`
— de preferência em `.webp`, com **1200 × 630 px** (tamanho ideal para
thumbnail e para compartilhamento em redes sociais) e menos de ~300 KB.

No topo do arquivo da notícia, em `src/content/news/*.md`, adicione no
frontmatter:

```yaml
image: "/images/news/nome-da-imagem.webp"
imageAlt: "Descrição curta da imagem"
```

A mesma imagem aparece automaticamente:

- como **thumbnail no card** da página inicial;
- como **thumbnail no card** da página `/news/`;
- como **imagem de capa grande** no topo da notícia;
- como **imagem de compartilhamento** (Open Graph / Twitter) quando o
  link da postagem é colado no Facebook, WhatsApp ou X.

## Guias: sem capa (por decisão)

Os guias em `src/content/guides/*.md` **não usam imagem de capa** — os
cards da home e das categorias renderizam sem imagem. Não crie imagens
genéricas só para preencher o card; se um guia precisar de uma imagem
específica (ex.: um diagrama), ela pode ser adicionada com `image:` e
`imageAlt:` no frontmatter, usando `public/images/guides/`.

## Como colocar imagens dentro do texto

Em qualquer lugar do corpo da postagem (Markdown), use:

```markdown
![Legenda da imagem](/images/news/nome-da-imagem.webp)
```

A imagem fica centralizada, responsiva, com bordas arredondadas no tema
escuro do site.

## Checklist rápido

- [ ] Imagem em `public/images/news/`, 1200 × 630 px, `.webp`
- [ ] `image:` + `imageAlt:` no frontmatter da notícia
- [ ] `npm run build` sem erros e conferir a página no ar
