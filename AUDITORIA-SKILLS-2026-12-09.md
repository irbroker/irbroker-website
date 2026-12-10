# Auditoria do site com as skills de criação de site — 09/12/2026

Branch `ajustes-2026-12-09`, prévia local. Seis frentes em paralelo, só leitura:
visual/anti-IA (avoid-ai-design + scanner, design-taste-frontend, hallmark) · UX (impeccable) · acessibilidade (ecc:accessibility, ecc:frontend-a11y, axe-core) · SEO/IA (seo-audit, ai-seo, ecc:seo) · conversão/copy (cro, copy-editing, marketing-psychology) · QA/performance (ecc:browser-qa).
Capturas: `D:/claude-tmp/claude/s/422453421107/scratchpad/audit-*/`. Auditoria anterior (outro escopo): AUDITORIA-2026-11-09.md.

Resultado geral: nada bloqueia. TypeScript sem erro, 11 rotas e 38 links internos ok, sem rolagem lateral em 320–1440 px, axe sem violações depois das animações, LCP local 0,3–1,1 s, CLS ~0.

## Pacote 1 — correções sem decisão de conteúdo (recomendo aplicar)

| # | Onde | Problema | Correção | Frentes |
|---|---|---|---|---|
| 1 | Comex e WellCare, Radar do mercado | Títulos e "Ler a nota" invisíveis (texto pedra sobre fundo pedra, 1,0:1) | Apagar a regra `:is(.theme-comex,.theme-wellcare) .radar-cartao h3…` (ajustes-taste.css ~L2549) | visual, a11y |
| 2 | Antes do PR | `dist/` velho: /sobre e /en/sobre ainda são "página movida" com noindex | Rodar `pnpm build` de novo e conferir | SEO |
| 3 | Abas Corporate/Real Estate | "SOLUÇÕES IRBROKER" em caixa alta (regra da marca) | `text-transform: none` em "irbroker" | UX |
| 4 | Submenu das verticais | Garantias / Patrimoniais / Linhas Financeiras levam todos à 1ª aba | Âncora por aba e abrir a aba certa ao carregar | UX |
| 5 | Menu do topo, 768–1180 px | Itens quebram em 2 linhas; traço dourado da página ativa fica solto sobre a foto | `nowrap` + esconder "Notícias/Quem somos" nessa faixa (ficam no Menu); indicador dentro do link | UX |
| 6 | Foco de teclado | Campo da Lia e campos do Contato com foco fraco (2,2:1 e 1,9:1) | Voltar o anel de foco global (ouro + marinho) | a11y |
| 7 | Lia | Esc fecha a Lia de qualquer lugar; avatar pré-carregado sem uso (srcset só 2x) | Esc só na janela; `srcset` 1x/2x e lazy no botão | a11y, QA |
| 8 | Abas no celular / 320 px | Abas saem da tela e a foto da Lia cobre "Riscos Patrimoniais" | Abas empilhadas abaixo de ~600 px; margem para a Lia | UX, a11y |
| 9 | Radar (Corporate, Comex, WellCare) | Grade de 3 colunas com 1–2 notas deixa buraco | Grade que se ajusta à quantidade | visual, UX |
| 10 | Notícias e Insights, celular | Títulos do Radar quebram em 6–9 linhas | Foto em cima e título embaixo abaixo de 600 px | visual |
| 11 | Alvos de toque | Links do rodapé com 22 px; verticais no menu mobile com 27 px | Mínimo 24 px (rodapé) e 44 px (menu) | a11y, UX |
| 12 | Menu | "Sustentabilidade: Projeto / 365" quebra | Manter "Projeto 365" junto | UX |
| 13 | Animações | Pulso ouro dos cartões das empresas em loop infinito | 2 ciclos e para | a11y |
| 14 | Projeto 365 | Aviso do motion (container sem position) | `position: relative` na seção | QA |
| 15 | Vídeo do topo de Riscos Corporativos | 4,4 MB (os outros ~1,5) | Reexportar em 1280 px, CRF ~28 | QA |
| 16 | Dados para o Google | Falta `WebSite` com nome "irbroker" (o Google ainda conhece "IRB - Insurance Risk Broker"); `sameAs` vazio na Comex e WellCare; "Faria Lima" dentro do endereço | Incluir `WebSite`, perfis das redes, endereço limpo | SEO |
| 17 | Títulos de janela | "Política de privacidade" e "Créditos" como h2 em todas as páginas | Trocar por `p` com `aria-labelledby` | SEO |

## Pacote 2 — precisa da sua decisão (mexe em algo aprovado ou em conteúdo)

**Visual / UX**
- A. Lia abre a janela sozinha (60 s / fim da página) e cobre botões e foco (WCAG 2.4.11). Sugestão: abrir sozinho só o balão-convite. (R3 manteve a Lia no site; isto é só o jeito de abrir.)
- B. Cartões "Integração onde o negócio exige estratégia": caixas cheias (regra do grupo), saem da margem do site (32 px x 72 px), bordas desiguais (ouro nos 2 da irbroker, cinza na Comex/WellCare); ícone em círculo sobre a foto.
- C. Abas com "01 / 02 / 03" + ícone (o Denys já preferiu sem número nas linhas de negócio, R7).
- D. Negrito em "Integração" e "estratégia" no título (palavra destacada, tell de IA).
- E. Metodologia: ícones em círculo marinho → ponto ouro no fio.
- F. Fontes misturadas nas páginas das marcas (Cinzel/Montserrat na Comex, Figtree/Montserrat na WellCare).
- G. "O grupo irbroker em números": bloco "Excelência que se mede na prática" parece um 9º número → subir para o cabeçalho (só posição).
- H. Fotos: guia WellCare com pessoas posando (regra de 06/11 e 29/11); "mão assinando" repetida em Corporate (aba Garantias e Radar).
- I. Abertura das páginas internas em alturas diferentes (167–243 px) e ícones diferentes para a mesma solução entre páginas.
- J. Rótulos em caixa alta espaçada em todo o site → frase normal.

**SEO**
- K. Endereços do site antigo sem 301 (`/home`, `/pessoa-juridica`, `/pessoa-fisica`): definir destinos.
- L. h1 sem o assunto da página; descrições quase iguais entre Home, Real Estate e Corporate; Home e Quem somos disputando o mesmo termo.
- M. Pouco texto nas páginas das verticais (~170–200 palavras) e nenhum guia de Riscos Corporativos.
- N. `llms.txt` para buscas por IA.

**Conversão**
- O. Cartões Corporate/Real Estate da Home não são clicáveis.
- P. Contato: campo "Mensagem" → "Qual é o desafio?" logo após a empresa; e-mail e telefone obrigatórios juntos; "Com qual empresa" para linhas da irbroker; telefone fixo no bloco de contatos.
- Q. Páginas das verticais e Quem somos sem prova (números/logos aprovados ficam só na Home).
- R. Home longa com CTA só no topo e no fim.
- S. Sem ferramenta de medição de conversão no código (confirmar se há na Vercel).
- T. WhatsApp do rodapé com DDD 41 (escritórios em SP): confirmar.
- U. Radar da Home com 2 de 3 notas da Comex.

## Pontos fortes (consenso)
Fotografia real e local; tabelas "exposição → solução" (melhor componente, sem cara de template); tipografia e paleta coerentes; navegação por teclado e abas no padrão; marca coerente ("grupo irbroker", transporte só na Comex); guias com fonte e base legal (bons para IA); sitemap/hreflang/canonical corretos.

## Não verificado
Leitor de tela real; geração estática oficial (grava no projeto); velocidade em produção; envio real do formulário; versão em inglês com capturas. A frente de UX usou só a skill impeccable (as outras três da lista não rodaram).

## Complemento — 2ª rodada (tipografia, padronização, segurança; skills: ecc:design-system, impeccable + detector, hallmark, web-design-guidelines, ecc:security-review, seo-audit)

Entram no **Pacote 1** (sem decisão de conteúdo):
- 18. Botão "Contato" sobre o vídeo do topo com contraste 3,05–5,11:1 (Home, ouro) e 3,3:1 (WellCare, ciano) com o cabeçalho transparente → fundo marinho translúcido no botão.
- 19. Títulos com palavra sozinha na última linha (Home, Comex) → `text-wrap: balance` onde faltar.
- 20. Cabeçalhos de segurança no `vercel.json`: `Content-Security-Policy` (próprio site, fontes, n8n.syravel.com) e `X-Frame-Options: DENY` / `frame-ancestors 'none'`.
- 21. /sobre com hierarquia invertida (h2 de 20–22 px menor que o texto de 24 px) → rótulos Missão/Visão/Valores e textos na escala certa.

Entram no **Pacote 2** (decisão):
- V. Design system: 152 tamanhos de fonte e 99 espaçamentos diferentes, escala `--t-*` quase não usada, `ajustes-taste.css` com 2.725 linhas e 105 `!important`, 9 pontos de quebra. Proposta: escala fechada de 6–7 tamanhos + tokens `--space-*` + consolidar o CSS (mudança grande, sem mexer no visual aprovado, com comparação de capturas antes/depois).
- W. 5ª fonte (Jost) carregada só para um rótulo; h3 em Montserrat no meio da Figtree na WellCare.
- X. Slogan "PROTECTING BUSINESS PERFORMANCE" em caixa alta espaçada (é o slogan da marca: manter?).
- Y. Proteção dos formulários no n8n (limite por IP, campo-armadilha, tempo de preenchimento, origem) — não verificado do lado do n8n.

Segurança ok: sem chaves no código, `pnpm audit --prod` limpo, sem `dangerouslySetInnerHTML`, `.env` ignorado, links externos com `noopener`, campo-armadilha nos formulários.

## Andamento (09/12)
- Feito (commit 9061ee1): Pacote 1 itens 1, 2, 6, 7 (Esc), 11 (rodapé 24px), 18, 20 (X-Frame-Options + CSP básica; CSP completa a testar na prévia). Rebuild feito.
- Feito: 21 e parte de V/W — Missão/Visão/Valores 34 px, h1 de Conteúdos 54 px, h3 pequenos num estilo só, h3 da WellCare em Figtree. Jost MANTIDA (é a fonte do logo "irbroker", v19) — o item W estava errado. Diagrama da Home mantido em 40 px (pedido de 08/12).
- Pendente: Pacote 1 itens 3, 4, 5, 7 (avatar da Lia), 8, 9, 10, 11 (menu mobile 44 px), 12–17, 19; Pacote 2 (A–U, X, Y); V itens 4–5 (escala fechada e limpeza do CSS); Cinzel na Comex (todos os títulos ou só os de seção).
