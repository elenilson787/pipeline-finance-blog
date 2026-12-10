# Imagens nas postagens — Pipeline Finance

## Notícias: com capa

As notícias usam imagem de capa. Salve a imagem em `public/images/news/`
— de preferência em `.webp`, com **1200 × 630 px** (tamanho ideal para
thumbnail e para compartilhamento em redes sociais) e menos de ~300 KB.

A capa usa de preferência uma FOTO REAL relacionada à notícia — fontes: busca de imagens (`image-search`), Unsplash, Pexels, Pixabay, Wikimedia Commons e foto oficial de imprensa da empresa. A foto deve ser relevante, sem marca d'água, com boa resolução (mínimo ~1200px de largura) e licença livre para uso editorial/comercial — prefira as que não exigem atribuição. Nunca use foto de agência (Reuters, AP, Getty). Se não houver foto real boa e relevante, gera a arte de fundo como antes (ilustração editorial azul-marinho, sem texto).

A capa leva o logo real da empresa ou instituição citada, num selo no
canto inferior esquerdo — mesma foto ou arte chamativa de fundo, sem texto.
Montagem com o script do blog principal:
`python3 tools/make-cover.py fundo.webp logo.png saida.webp`
(ele deixa a capa em 1200×630 e escolhe o selo sozinho: logo escuro →
selo claro, logo claro → selo escuro). O logo nunca é gerado por IA —
IA deforma logos — e sim o arquivo real, de preferência do Wikimedia
Commons ou do press kit / site oficial, em PNG com transparência, sem
alterar cores nem esticar. Sem texto na capa: o título vai no texto do
post. Se não houver logo limpo, publica só com a arte de fundo. O uso
do logo é editorial, para identificar o assunto — não sugere endosso.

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
