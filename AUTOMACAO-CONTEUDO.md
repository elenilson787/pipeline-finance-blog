# Automação de conteúdo do blog — Pipeline Finance

Plano de publicações automáticas (com aprovação humana antes de publicar)
para manter o blog ativo e crescer o tráfego — que é o que faz o AdSense
render. **Somente finanças e cripto, em inglês.** Nada de SaaS, IA ou
reviews de ferramentas — esses assuntos ficam no blog principal
(pipelineasafi.com).

## Como funciona

- **Todo dia, ~7h (horário de Belém)**, uma tarefa automática pesquisa as
  notícias do dia, escolhe 1–2 assuntos e prepara os rascunhos.
- Os rascunhos ficam em `drafts-news/` (fora do site) com texto, capa e
  fontes — **nada é publicado sem aprovação**.
- Você aprova no chat (um toque) e eu publico: mover para
  `src/content/news/`, subir a capa, publicar e conferir no ar.
- 1 guia evergreen novo por semana, com pesquisa (fila abaixo).

## Editorias diárias (notícias)

Rotação sugerida — 1 a 2 por dia, sem repetir o assunto da véspera:

1. **Cripto e mercados** — preço do Bitcoin/Ethereum/Solana, ETFs, regulação.
2. **Finanças e macro** — Fed, juros, inflação, bolsas, dólar.
3. **Segurança e pós-quântico** — avanços em criptografia, upgrades de
   redes (Bitcoin, Ethereum, Solana, Zcash), carteiras.
4. **ETFs e institucionais** — fluxos de ETFs, Strategy/MicroStrategy,
   bancos e fundos entrando/saindo de cripto.
5. **Regulação** — SEC, Congresso dos EUA, Europa (MiCA), Brasil (Banco
   Central, CVM) quando afetar o mercado global.

## Fontes para acompanhar

- Cripto/finanças: Investopedia, CoinDesk, Cointelegraph, ForkLog,
  TradingView News, Bloomberg Crypto, The Block.
- Dados: CoinGecko, Farside (fluxos de ETFs), Arkham (movimentação
  on-chain), Federal Reserve (FRED).
- Oficiais: comunicados da SEC, do Fed, dos desenvolvedores do Bitcoin
  Core e da Ethereum Foundation.

## Fila de guias (1 por semana, com pesquisa)

- How to Store Crypto Safely: A Beginner's Security Checklist
- Best Bitcoin ETFs in 2026: Fees, Size and What to Compare
- What Is a Stablecoin? USDT vs USDC Explained
- Crypto Taxes in the US: What Beginners Need to Know
- Dollar-Cost Averaging Bitcoin: Does It Work?
- What Is DeFi? A Beginner's Guide to Decentralised Finance
- How to Spot a Crypto Scam: 10 Red Flags

## Regras de qualidade (não negociáveis)

- Texto original, em inglês, com fontes citadas e link para a fonte.
- **Nada de conselho de investimento**; toda página de finanças/cripto
  leva o aviso "This is not financial advice" e link para `/disclaimer`.
- Preços e números só com fonte verificada no dia; sem inventar dados.
- Imagem de capa própria (gerada) em `public/images/news/`, 1200×630.
- Não republicar o mesmo assunto em menos de 7 dias.
- Guias não usam imagem de capa gerada — o card renderiza sem imagem.
