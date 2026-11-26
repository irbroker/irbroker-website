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
