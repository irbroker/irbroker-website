# Site irbroker: o que falta (26/11/2026)

Versão de trabalho: `09-Desenvolvimento-de-Sistemas/site-irbroker-depois` (branch `depois-sugestoes`), rodando em http://localhost:5174.
Versão antes: tag `antes-sugestoes` (site oficial intocado). Ajustes visuais da taste-skill concentrados em `client/src/styles/ajustes-taste.css`.

## 1. Relatório do colega do Denys (22/11): itens em aberto

| Item | O que falta | Depende de |
|---|---|---|
| 07 Indicadores | Confirmar definições e números (renovação, "grandes contratos", parceiras, anos de mercado) | Denys |
| 08 Clientes por segmento | Classificar cada logo (fundos/proprietários, saúde, tecnologia, transporte) e confirmar permissão de uso das marcas | Denys |
| 09 Projeto 365 | Regra exata (quais apólices geram árvore), texto mais completo, fotos reais dos plantios, talvez página própria | Denys |
| 14 Corporate em Conteúdos | Guia sobre D&O, E&O, RC, riscos patrimoniais e governança. Validar normas Susep antes (Circ. 553/2017 e 637/2021 só confirmadas em fontes secundárias) | Validação técnica + Denys |
| 15 Radar do mercado | Definir quem publica e aprova notícias, frequência e se haverá CMS | Operação |
| 06 Gráfico ligando especialidades | Não aplicado: seção removida a pedido em 18/11 | Decisão mantida |
| 18 Logo Comex | Não aplicado: logo atual é o oficial | Decisão mantida |

## 2. Revisão visual (taste-skill): o que a inspeção ainda aponta

| Página | Falhas graves (início → agora) | O que sobra |
|---|---|---|
| Home | 9 → 1 | Barra fixa do celular cobre títulos ao rolar |
| Riscos Corporativos | 9 → 2 | Título longo no celular; barra fixa |
| Comex Broker | 6 → 1 | Título longo no celular |
| WellCare Broker | 6 → 1 | Título longo no celular |
| Real Estate | 6 → 2 | Título longo no celular; barra fixa |
| Sobre | 6 → 3 | Poucas fotos (2 de 4); título longo no celular; barra fixa |
| Conteúdos | 5 → 3 | Títulos de notícias longos no tablet; título do guia em destaque longo no celular; rótulos curtos colados no título seguinte |
| Contato | 6 → 4 | Cartões com ícone (pedido do relatório, itens 02/17); contornos finos do formulário; poucas fotos (1 de 4); página fora de centro no computador |

### Títulos que passam de 2 linhas no celular (só resolve encurtando o texto)
- Riscos Corporativos: "Proteção estratégica para patrimônio, governança e desempenho empresarial."
- Real Estate: "Proteção especializada para quem constrói, desenvolve e administra patrimônio imobiliário."
- Comex Broker: "Proteção para operações que conectam mercados, mercadorias e negócios."
- WellCare Broker: "Soluções para proteger pessoas e fortalecer organizações."
- Sobre: "Corretora consultiva de seguros e benefícios para empresas."
- Contato: "Qual desafio podemos ajudar sua empresa a superar?"
- Conteúdos: "Inteligência e tendências para decisões mais seguras." e "RCTR-C, RC-DC e RC-V: os três seguros obrigatórios do transportador"

### Decisões para o usuário
- Barra fixa "Falar com um especialista" no celular: manter (cobre títulos por instantes) ou trocar por outra solução.
- Fotos novas para Sobre e Contato (buscar no Pexels e escolher).
- Foto ao lado de "Sinais" em Riscos Corporativos é a dos executivos de terno (mesma do painel da Home): manter ou trocar.
- Fundo passou de creme (#F5F4F1) para pedra neutra (#F4F5F5): confirmar.

## 3. Outros pontos
- Página de comparação antes/depois (`09-Desenvolvimento-de-Sistemas/Comparativo-site-2026-11-23`) está desatualizada: refazer com os prints atuais.
- Link de prévia para o Denys ver fora deste computador: publicar só com pedido explícito.
- Levar o "depois" ao site oficial: só depois da aprovação do Denys.
- Limpeza: regra CSS `.project-label` ficou sem uso (secoes.css e tipografia.css).

## 4. Celular (skill mobile-native, 26/11)
- Conferir num celular de verdade (emulação não reproduz): barra fixa respeitando a área do iPhone (viewport-fit=cover), hover que não gruda, resposta ao toque. Para testar: abrir http://<IP-do-computador>:5174 no celular na mesma rede.

## Rodada de 08/12/2026 — fazer tudo de uma vez quando a lista fechar
Usuário: "fazer tudo, más antes tem umas coisa que quero colocar na lista para fazer tudo de uma única vez".

Da auditoria impeccable (15/20):
1. [x] "+" do FAQ em ouro sobre fundo claro (1,95:1) → bronze
2. [x] Celular: título principal (23px) menor que os subtítulos (26px)
3. [x] Celular: trilha "Início" sobre foto com 3,9:1 (Corporate, Real Estate)
4. [x] Fundo bege aparecendo na página WellCare
5. [x] Cinzas esverdeados antigos (indicador dos painéis, fio dos campos, conector do diagrama)
6. [x] Palavra sozinha na última linha dos parágrafos (36)
7. [x] Títulos com a última linha bem mais curta (20)
8. [x] (falso positivo: faixa já ocupa a largura toda) Seção encostada na borda na Comex e WellCare (celular)

Pedidos do usuário:
9. [x] Atendente no canto da tela, como a "Marcela" da Mutuus (print do usuário, 08/12): a Lia, com nome, "online agora", saudação e botão de ação. A decidir antes de fazer: (a) o botão abre o WhatsApp da Lia ou (b) a conversa acontece no próprio site, ligada ao n8n; e qual imagem usar como avatar.
   Decidido (08/12): roteiro curto na janelinha (nome → empresa → assunto com 4 botões → celular, com consentimento) → dados vão ao n8n (aviso ao comercial e à Paula) → botão "Continuar no WhatsApp" com mensagem pronta para a Lia. Foto: a da Lia enviada pelo usuário (client/public/media/lia-avatar-original.png). Junto: corrigir o nó Validar do fluxo uiDREOqT8k4u0HPA para os nomes novos (Real Estate, WellCare Broker).
   Título da Lia (usuário, 08/12): "ela é assistente comercial" → subtítulo "Assistente comercial · Grupo irbroker". Pendente: dizer que é virtual na saudação (recomendação minha, aguardando OK).
10. [x] Cabeçalho em 3 camadas no estilo da Howden (print do usuário, 08/12: "gostei desse menu"): (1) faixa fina no alto com aba à esquerda e "Grupo" à direita; (2) linha do logo com links utilitários à direita; (3) linha inteira de menu com itens e "Menu ☰" à direita, separada por fio fino. Proposta de conteúdo em aprovação (ver resposta de 08/12).
    Aprovado (usuário, 08/12: "sim, pode ser assim"): faixa fina = abas irbroker / Comex Broker / WellCare Broker (atual com fio ouro) + "Grupo irbroker" à direita; linha do logo = atalhos "Radar do mercado" e "Fale com a Lia" (abre a janelinha); menu = itens da empresa atual + "Menu ☰" com painel; ao rolar fica só o menu; celular = logo + Menu ☰.
    Ajuste (usuário, 08/12: "aqui colocar em inglês notícias ok?", no lugar do "Howden One Network"): o atalho "Radar do mercado" da linha do logo vira "Market News" (em inglês, como a Howden). A página de destino continua em português.
11. [x] (commit b932b99) Seletor de idioma PT / EN na faixa de cima (print do usuário, 08/12: "colocar linguagem também inglês e português", como o "BR-PT" da Howden). Exige versão em inglês do site: escopo a confirmar (recomendado: páginas institucionais; guias e Radar seguem em PT).
    Decidido (usuário, 08/12: "site inteiro"): versão EN de todas as páginas, inclusive guias e Radar do mercado, em /en/...; mesmo layout e fotos (assumido); revisão do inglês por alguém da equipe antes de publicar.
12. [x] Projeto 365: trocar a foto da floresta pela foto do institucional (usuário, 08/12: "aqui colocar a imagem do nosso institucional"). Arquivo: 04-Marca-e-Materiais/Apresentacoes/2026-11-16-Institucional-Comex-Broker-v5/img/fotos-proc/mix-pixabay-3409907.jpg (copas de árvores vistas de baixo, Pixabay 3409907, 1920x1329), a mesma do slide 14 da irbroker v19 e do slide 12 da Comex v29.
13. [x] Home, texto sob o diagrama Empresa → irbroker → Seguradoras (usuário, 08/12: "aqui precisamos melhorar"). Proposta em aprovação (ver resposta de 08/12).
14. [x] Home, textos de abertura dos números ("A solidez da irbroker..." e "Cada indicador abaixo...") — usuário, 08/12: "também precisamos melhorar".
    REGRA para 13 e 14 (usuário, 08/12: "não mudar os textos, mas melhorar como está colocado no site"): nenhuma palavra muda; só apresentação (tamanho, cor, largura, quebra de linha, espaçamento, destaque).
15. [x] Assinatura de notícias por e-mail no estilo do Aon Insights (prints do usuário, 08/12: "vamos adaptar isso para nosso site, vamos enviar também"): texto curto + campo de e-mail sublinhado + botão contornado "Assine", no rodapé de todas as páginas. Reaproveita o componente Newsletter que já existe na página Conteúdos.

## Rodada 2 de 08/12 — ajustes depois de ver o site (fazer tudo de uma vez)
16. [x] Abas "irbroker / Comex Broker / WellCare Broker" na faixa de cima: usuário não gostou ("não gostei disso"). Definir substituto. — Feito 08/12: faixa de cima removida; as empresas foram para o menu (item 19).
17. [x] Remover o link "Grupo irbroker" da faixa de cima (usuário, 08/12: "remover"). — Feito 08/12.
18. [x] Logo do cabeçalho "dá para melhorar" (usuário, 08/12). Proposta: igualar ao institucional v19 aprovado (símbolo em vetor irbroker-simbolo.svg + "irbroker" em Jost regular, sem a linha "CORRETORA DE SEGUROS"), linha do logo mais compacta. — Feito 08/12: símbolo em vetor + "irbroker" em Jost regular (fonte própria no site), sem a linha de baixo; mesmo logo no rodapé.
19. [x] Linha do menu "dá para melhorar" (usuário, 08/12). Proposta em aprovação: 4 empresas no menu (as abas saem) + divisor + Conteúdos, Sobre ▾, Contato como botão contornado; opcional: painel por empresa ao passar o mouse com os principais produtos. — Feito 08/12: painéis por mouse/foco (Esc fecha), Contato contornado (bronze sobre claro); no celular o menu lista tudo, sem painéis.
    Aprovado (usuário, 08/12: "sim"): menu com as 4 empresas + divisor + Conteúdos, Sobre ▾, Contato em botão contornado, e painel por empresa ao passar o mouse com os principais produtos.
20. [x] Janela da Lia abrir sozinha quando a pessoa rolar a página (usuário, 08/12: "aqui ela aparecer quando rolar, entende?"). Plano: no computador abre a janela inteira depois que a pessoa passa do topo (uma vez por visita; se fechar, não volta); no celular só o balão de convite, para não cobrir a tela. — Feito 08/12: abertura automática uma vez por visita no computador, sem tirar o foco de quem lê; balão no celular; timer de 8 s removido.
21. [x] Remover o atalho "Fale com a Lia" do cabeçalho (usuário, 08/12: "remover"); a Lia fica só no canto da tela. Tirar também do menu do celular. — Feito 08/12 (cabeçalho e menu do celular; componente AbrirLia removido).
22. [x] Trocar o nome "Market News" por "Newsletter" (usuário, 08/12: "Newsletter vamos colocar este nome"): atalho do cabeçalho, painel do Menu, menu do celular e texto da assinatura no rodapé ("Assine a Newsletter..."). O atalho leva à assinatura no rodapé (no Conteúdos, à assinatura da página). Na versão EN também "Newsletter". — Feito 08/12: atalho leva a #newsletter (rodapé; em Conteúdos, a assinatura da página).
23. [x] Título do topo da Home: rever tamanho e forma "de uma maneira estratégica" (usuário, 08/12). Proposta em aprovação: manter as 2 frases no mesmo corpo (pedido da Paula), reduzir de 66 para ~54px, bloco na metade esquerda (o vídeo respira à direita), mais respiro até o subtítulo. — Feito 08/12: 54px no computador, 40px no tablet, 30px no celular; as duas frases no título.
24. [x] Assinatura "PROTECTING BUSINESS PERFORMANCE" (do institucional irbroker) — onde usar no site (usuário, 08/12). Proposta em aprovação: (1) Home, linha em ouro espaçado acima do título do topo; (2) rodapé, sob o logo, como no slide de contato do institucional. Igual em PT e EN (é a assinatura em inglês da marca). — Feito 08/12.
    Decidido (usuário, 08/12): só no topo da Home, acima do título, em ouro espaçado e pequena (opção 1). Rodapé não.
25. [x] Home, 1º parágrafo sob o diagrama (o de abertura, em destaque) passa a ser, palavra por palavra (usuário, 08/12): "A irbroker é uma corretora especializada em Real Estate & Corporate Risk, dedicada a proteger o patrimônio, as operações, as responsabilidades e os resultados das empresas." (ponto final acrescentado). O 2º parágrafo ("Somos parceiros estratégicos...") continua. EN: "irbroker is an insurance broker specialized in Real Estate & Corporate Risk, dedicated to protecting companies' assets, operations, liabilities and results." — Feito 08/12 (PT e EN).
26. [x] Remover o 2º parágrafo sob o diagrama ("Somos parceiros estratégicos...") — usuário, 08/12: "remover". Também na versão EN. — Feito 08/12.
27. [x] Home: trazer o slide 3 do institucional irbroker v19 ("O que nos torna diferentes" + "Metodologia irbroker" em 5 etapas) de forma bem elaborada (usuário, 08/12: "precisamos ter isso de forma bem elaborada, buscar referências, na primeira página"). Plano em aprovação: faixa ouro de largura total logo após o diagrama; título e texto literais do v19 à esquerda; skyline pontilhado de SP (assinatura gráfica do institucional, função skyline() do gerar_v19_APROVADA.py exportada em SVG) à direita; abaixo, as 5 etapas ligadas por uma linha que se desenha ao rolar, cada etapa entrando em sequência (sem animação com movimento reduzido). Avaliar: a seção "Nossa metodologia" do Sobre tem 3 etapas (Conhecer/Estruturar/Acompanhar) — alinhar às 5 do institucional para não haver duas metodologias. — Feito 08/12: faixa ouro com skyline pontilhado (SVG gerado pela skyline() do v19), linha que se desenha e etapas em sequência; o Sobre usa o mesmo componente só com a Metodologia (as 3 etapas antigas saíram).
28. [x] REGRA (usuário, 08/12): "Tudo tem que bater junto com a institucional" (v19 validado; texto em TEXTO-INSTITUCIONAL-V19.md). Conferência site × v19: — Feito 08/12 (a–i, PT e EN). Desvio: no Sobre, os números da seção Quem somos também passaram ao texto da v19 ("em garantias estruturadas", "de experiência dos profissionais"). Descrições curtas sob os 4 números da Home mantidas (não existem na v19).
    a. Home, título: 2ª frase "A estratégia faz a diferença." → "Estruturá-lo é a estratégia." (slide 1). Subtítulo "Seguros e gestão de riscos para todos os riscos corporativos." não existe na v19 → decidir (tirar ou manter).
    b. Home, números (slide 3): "O grupo irbroker em números." / "Experiência, capacidade técnica e relacionamento com o mercado."; +R$ 15 bi em patrimônio segurado · +R$ 700 mi em garantias estruturadas · +500 mil m² de área segurada · +20 anos de experiência dos profissionais. No site sobram 95% renovação, +50 contratos e +20 parceiras (não estão na v19) → decidir.
    c. Home, painéis das 4 empresas (slide 10): Corporate "Gestão de riscos corporativos e operações."; Real Estate "Gestão de riscos para ativos e operações imobiliárias."; Comex "Gestão de riscos para comércio exterior e logística."; WellCare "Gestão de saúde, vida e benefícios corporativos."
    d. Home, logos: "Empresas que confiam na nossa expertise." e "Acesso às principais seguradoras do mercado." (slides 11 e 12).
    e. Projeto 365 (slide 13): rótulo "Nossos compromissos · Projeto 365", título "Cada apólice, uma árvore.", texto "Para cada apólice emitida, o Grupo irbroker planta uma árvore em nome do cliente."
    f. Metodologia (slide 4): item 27 na Home + trocar a de 3 etapas do Sobre pelas 5 da v19.
    g. Sobre, "Quem somos" (slide 2): "Proteção para além das apólices." + os 4 parágrafos.
    h. Real Estate, card Garantias: "BTS" → "Built to Suit" (slide 7). Subtítulos das 3 frentes (slide 6): "Contratos e obrigações", "Ativos e continuidade da operação", "Decisões, dados e terceiros".
    i. Fechamento/contato (slide 14): "Diagnóstico de riscos para o seu negócio." + "Uma análise especializada para avaliar as exposições da sua operação, com um parecer técnico sobre as principais prioridades de proteção." + "Agende uma reunião de diagnóstico com nossos especialistas." → avaliar usar no fechamento das páginas irbroker.
    Tudo também na versão EN.
    28b decidido (usuário, 08/12: "NÃO" para tirar): os 3 números extras (95% renovação, +50 contratos, +20 parceiras) FICAM no site. Os 4 da v19 seguem o texto da v19.
    28i decidido (usuário, 08/12: "SIM"): fechamento das páginas da irbroker (Home, Corporate, Real Estate, Sobre, Conteúdos, guias da irbroker) com o bloco do slide 14: "Diagnóstico de riscos para o seu negócio." + texto + as 4 frentes (Garantias, Riscos Patrimoniais, Linhas Financeiras, Responsabilidade Civil) + "Agende uma reunião de diagnóstico com nossos especialistas." no lugar de "Vamos conversar sobre a sua empresa.". Comex e WellCare mantêm o fechamento atual.
    28a decidido (usuário, 08/12: "manter"): subtítulo da Home fica. Usuário: "pode fazer" — rodada 16–28 liberada.
29. [x] Conferência das demais páginas com a v19 (08/12): Riscos Corporativos e Real Estate com as 3 frentes da v19 (slides 7–9) em cada cartão: título, frase, "Aplicações" da vertical da página e "Soluções irbroker" do slide (sem os 5 cartões antigos: Seguro Garantia, Patrimonial e Property, D&O/E&O/Cyber, RC, Demais Produtos); itens das listas não quebram no meio. Sobre: h1 "Proteção para além das apólices." (sai "Corretora consultiva de seguros e benefícios"; sem repetir a frase no Quem somos), Nossa história com as 3 frentes nas duas unidades, números do Quem somos = os 4 da v19 (+500 mil m² no lugar de +20 parceiras; Home intocada); no celular os números do Sobre não estouram mais a coluna. SEO de /, /corporate, /real-estate e /sobre reescrito com o texto da v19, sem cargas nem benefícios como serviço da irbroker (JSON-LD não tem descrição). PT e EN. Ficaram, por decisão ou por não falarem da irbroker: +50 contratos de vida e saúde "sob gestão consultiva irbroker" na Home (28b), Visão do Sobre citando "saúde e benefícios" (texto do Denys, do grupo), meta de /conteudos (cita as especialidades do Grupo).

## Rodada 3 de 08/12 — usuário: "vou te mandar uma sequência de alterações e você faz de uma única vez"
30. [x] Home, seção dos painéis das 4 empresas ("Integração onde o negócio exige estratégia." + painéis Riscos Corporativos / Real Estate / Comex Broker / WellCare Broker) — usuário, 08/12: "aqui precisamos melhorar" (print). Pontos que vejo: título solto numa faixa bege, desconectado dos painéis; painéis colados nas bordas e entre si; logo da Comex dourado sobre céu claro quase ilegível; marcas pequenas no canto; textos só no painel aberto.
    Definido (usuário, 08/12, print do slide 10 da v19: "aqui eu sei o que melhorar... fazer com as mesmas imagens, colocar aquele cano em cima que liga os fluxos e dar ênfase nas duas principais, os textos também iguais"): refazer como o slide 10 — 4 cartões em faixa marinho; "cano" ouro no topo ligando os 4 (linha horizontal com pontos e hastes descendo a cada cartão); fotos do slide 10 no tom do grupo (cx-): Corporate irb-pexels-30254621, Real Estate commons-faria-lima-cateb-01, Comex pexels-12530458, WellCare pexels-7579831; marca + ícone em círculo ouro na quina da foto; textos literais do slide 10; ÊNFASE nas duas irbroker (Corporate e Real Estate): borda ouro e texto em ouro; Comex e WellCare com borda discreta e texto claro.
31. [x] Páginas Riscos Corporativos × Real Estate (usuário, 08/12: "os riscos que aparecem aqui é o mesmo? olhar a apresentação como está separado", prints dos slides 7–9 da v19). Avaliação: as 3 frentes são iguais nas duas páginas (título, frase e Soluções irbroker idênticos); só muda a linha "Aplicações". A v19 é organizada por SOLUÇÃO (cada slide serve às duas verticais), o site por VERTICAL. E falta no site a coluna "Principais exposições" ligada à solução (o melhor conteúdo dos slides; hoje as soluções são uma lista corrida com pontos). Opções em decisão: A) tabela exposição → solução literal da v19 nas duas páginas, com a aplicação da página; B) cada página só com as exposições da sua vertical (divisão minha, não está na v19); C) página única de Soluções + verticais só com o que difere.
    Decidido (usuário, 08/12: "vamos de opção A"): tabela exposição → solução literal da v19 (slides 7–9) nas duas páginas, com a linha de aplicação da página em destaque. PT e EN.
32. [x] Fundo claro igual ao institucional "em tudo" (usuário, 08/12, print da faixa "Excelência que se mede na prática": "o branco quero o mesmo do institucional"). Medido: a faixa já é #ECE7DF, idêntica aos slides claros da v19 (pixel dos prints dos slides 7 e 9 = #ECE7DF). O que foge: blocos em branco puro #FFF (≈20 regras: cartões, painéis, formulário de contato, menu do celular) e a página WellCare (#F4F5F5). Fazer: todo fundo claro do site → #ECE7DF; campos de digitação continuam brancos (legibilidade). WellCare: perguntar.
    Feito 08/12 (30–32). 32: WellCare mantém a paleta própria (sem resposta do usuário; padrão anterior). Janela da Lia fora (arquivo em edição por outra sessão).

## Rodada 4 de 08/12 — usuário: "vou mandar mais alterações" (fazer tudo de uma vez)
33. [x] Título da seção das empresas "Integração onde o negócio exige estratégia." — usuário, 08/12: "deixar em negrito em pontos estratégicos". Proposta: negrito (peso 500–600) em "Integração" e "estratégia", o resto no peso leve atual; mesma lógica no EN ("Integration", "strategy").
34. [x] Animação na seção das empresas (usuário, 08/12: "podemos colocar uma animação", print do cano e dos 4 cartões). Hoje só há a entrada (cano se desenha, cartões sobem em sequência). Proposta: depois de montado, um pulso ouro percorre o cano da esquerda para a direita e desce por cada haste; ao chegar, o ícone do cartão acende (círculo preenche em ouro) — mesmo pulso do diagrama Empresa → irbroker → Seguradoras, que o usuário aprovou. Repetição lenta (a cada ~6 s), só enquanto a seção está na tela; parado com movimento reduzido. Hover no computador: cartão sobe 4px e a haste acende.
35. [x] Rodapé: ícones do Instagram e do LinkedIn "muito pequeno" (usuário, 08/12, print do rodapé). Proposta: ícones de ~16px → 24px, área de toque 44×44px, mais espaço entre eles, alinhados ao logo; em ouro ao passar o mouse.
36. [x] Remover a linha "Foto Real Estate: Mauro Cateb, CC BY-SA 4.0" sob os cartões das empresas (usuário, 08/12: "remover"). Atenção: a licença CC BY-SA 4.0 da foto (Wikimedia Commons) exige crédito ao autor. Plano: tirar as duas linhas visíveis da Home (sob os cartões e sob a régua do Real Estate) e manter o crédito numa página "Créditos das imagens" com link discreto no rodapé, junto da Política de privacidade (prática aceita pela licença). Alternativa se não quiser crédito nenhum: trocar a foto por uma do Pexels.
37. [x] Home, linhas de negócio: listas Corporate (Governança…Finanças) e Real Estate (01 Terreno…06 Investimento) — usuário, 08/12: "precisamos melhorar" (print). Problemas: as duas listas começam em alturas diferentes (o texto do Real Estate é mais longo); parecem lista de formulário (traço + fio cinza), sem peso; a sequência do ciclo imobiliário não se lê como ciclo. Proposta: (a) alinhar as duas listas na mesma altura (grade compartilhada entre as duas colunas); (b) Real Estate como linha do tempo horizontal: fio ouro com 6 marcos (ponto + 01…06 + nome), lendo Terreno → Investimento da esquerda para a direita, desenhando ao aparecer; no celular, vertical; (c) Corporate como índice 3×2 com fio ouro curto acima de cada dimensão e nome maior (as dimensões não têm ordem, então sem números); (d) nomes em 18–20px em vez de 16px; (e) sai o crédito da foto (item 36).
38. [x] Topo da Home: dourado do degradê marinho → ouro "pouquinho mais forte" (usuário, 08/12, print). Hoje o ouro entra a 38% (86%) e 50% (100%) de opacidade; passar para ~50% e ~64%, começando um pouco antes (~80%), sem mexer no marinho atrás do texto (contraste do título). Celular: brilho do pé de 45% → ~55%.
39. [x] Diagrama Empresa → irbroker → Seguradoras: o símbolo do centro deve "conectar e desconectar" ao rolar (usuário, 08/12, print do símbolo entre os dois fios). As duas peças (teal e amarela) já são imagens separadas. Proposta: animação ligada à rolagem: ao entrar na tela as peças chegam afastadas e se encaixam quando o bloco está no meio da tela; ao continuar rolando, voltam a se afastar (e o inverso ao subir); os fios laterais só "acendem" em ouro com as peças encaixadas. Parado e encaixado com movimento reduzido.
40. [x] Janela da Lia não aparece de novo ao subir e descer (usuário, 08/12, print da janela). Causa: regra do item 20 — abre sozinha uma vez por visita (sessionStorage "lia-auto"); se a pessoa fecha, não volta até abrir o site em outra aba/visita. A decidir: (a) reabrir a cada vez que a pessoa volta ao topo e desce de novo; (b) reabrir no máximo 1 vez a mais, depois de ~60 s ou ao chegar perto do fim da página; (c) manter. Recomendo (b): insistir sem perseguir quem fechou. Atenção: LiaChat.tsx tem alterações de outra sessão não salvas; combinar antes de mexer.
    Decidido (usuário, 08/12: "b"): reabrir a janela da Lia no máximo 1 vez a mais, depois de ~60 s na página ou ao chegar perto do fim da página.
41. [x] Topo da Home: botão "Falar no WhatsApp" (usuário, 08/12: "você acha interessante ter isso aqui?"). Minha avaliação: não — duplica a Lia (que leva ao WhatsApp já com nome/empresa/assunto pelo n8n; o link direto pula a qualificação), divide a atenção com o botão principal e repete o que tiramos do fechamento ("a Lia já leva"); no celular a barra fixa já tem WhatsApp. Proposta: só "Falar com um especialista"; opcional link discreto sem caixa "Conhecer as soluções". Aguardando OK.
    Feito 08/12 (33–41). 41: botão do WhatsApp removido do topo, sem link no lugar. 36: créditos CC BY-SA numa janela "Créditos das imagens" no rodapé (como a Política de privacidade). 39: testado por sonda (meio = encaixado; acima/abaixo = afastado ~73px e linhas apagadas). 40: testado (abre → fecha → não volta no meio → reabre perto do fim → fecha → não volta).

## Rodada 5 de 08/12
42. [x] Páginas das frentes: remover a seção "Sinais de que é hora de revisar" (lista + foto) — usuário, 08/12: "remover" (print da página Riscos Corporativos). A seção é o mesmo bloco nas 4 páginas (Riscos Corporativos, Real Estate, Comex, WellCare): sai em todas. A frase "Disponibilidade, aceitação e coberturas dependem da análise de cada seguradora." fica (proteção legal: não prometer cobertura), movida para o fim da seção Soluções.
    Feito 08/12 (usuário: "de onde estiver"): seção removida das 4 páginas, dados "signals" apagados (PT/EN), aviso de aceitação no fim de Soluções.
