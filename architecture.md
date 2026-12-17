# Arquitetura e direção visual — Érica Miranda

## Arquitetura

- Aplicação React/Vite de página única, servida pelo preset estático `pnpm dev:static`.
- `client/src/pages/Home.tsx` concentra a composição da página e o conteúdo editorial, com dados locais tipados para competências, experiência, projetos e aprendizados.
- `client/src/index.css` define o sistema visual, layout responsivo, estados de interação e animações leves.
- `client/public/manus-routes.json` registra a rota pública `/` para o gateway.
- Não há autenticação, banco de dados ou servidor necessário: o objetivo é apresentar a profissional e gerar contato.

## Design movement

**Editorial technology / warm systems**: um portfólio com direção editorial de revista técnica, combinando superfícies creme, grafite e terracota com detalhes de diagrama e dados.

## Core principles

1. **Clareza antes de ornamentação:** cada bloco responde a uma pergunta de quem recruta ou quer colaborar.
2. **Precisão humana:** a linguagem técnica é acessível, e a trajetória pessoal aparece sem ocupar o lugar da competência.
3. **Sinal visual de engenharia:** grids finos, marcadores, etiquetas e linhas de conexão lembram arquitetura e fluxos de dados.
4. **Convite à conversa:** CTAs e microinterações conduzem a LinkedIn, e-mail e currículo sem fricção.

## Color philosophy

O creme cria proximidade e leitura confortável. O grafite ancora a experiência e a precisão. O terracota funciona como assinatura: é a energia da transição para uma nova fase, com mais calor do que o azul corporativo tradicional. Verde suave aparece apenas como estado de sistema e sinal de disponibilidade.

- `--paper`: #F3EBDD
- `--paper-2`: #E9DFD0
- `--ink`: #22211F
- `--muted`: #6F6A63
- `--accent`: #C65D45
- `--accent-dark`: #8F3E31
- `--signal`: #6B8F71
- `--line`: rgba(34, 33, 31, .14)

## Layout paradigm

A página segue uma narrativa vertical com um rail lateral de seção e blocos assimétricos. A hero combina uma coluna editorial ampla com um painel de sinal técnico. Experiência e projetos usam módulos com pesos diferentes, evitando uma grade rígida e repetitiva.

## Signature elements

- Selo circular `EM / AI` no topo, tratado como marca e ponto de navegação.
- Micro-rótulos monoespaçados com `//` para marcar contexto, fase e tipo de informação.
- Linhas finas, nós e cartões de terminal para traduzir arquitetura de sistemas em linguagem visual.

## Interaction philosophy

Interações são diretas e silenciosas: links têm sublinhado que cresce, cartões sobem poucos pixels, filtros trocam o conteúdo sem modal e o menu móvel abre com foco claro. O movimento nunca compete com a leitura.

## Animation

- Entrada da hero em sequência curta de opacidade e deslocamento vertical.
- Sinal técnico com pulso lento no indicador verde.
- Hover nos cartões com transição de 180ms e leve mudança de borda/sombra.
- Respeitar `prefers-reduced-motion` e remover deslocamentos para usuários que preferem menos movimento.

## Typography system

- **Display:** Fraunces, peso 500–600, para títulos editoriais e a assinatura da hero.
- **Interface/body:** DM Sans, pesos 400–700, para leitura, navegação e CTAs.
- **Technical labels:** ui-monospace, com tracking aumentado e caixa alta.
- H1 grande e compacto em desktop; parágrafos com largura controlada; números de timeline com destaque em terracota.

## Brand essence

**Posicionamento:** um site-portfólio para empresas e pessoas que precisam de uma profissional capaz de ligar dados, arquitetura e IA a problemas reais.

**Personalidade:** precisa, humana, construtora.

## Brand voice

Headlines são afirmativas e específicas. CTAs são convites objetivos, sem promessas infladas.

- “IA em produção começa antes do modelo.”
- “Vamos conversar sobre o problema por trás da tecnologia.”

## Wordmark & logo

O wordmark usa `ÉRICA MIRANDA` em caixa alta com uma marca `EM` desenhada como duas colunas e uma linha de conexão, sugerindo uma pequena arquitetura. O símbolo aparece no selo circular do header e como ícone do projeto.

## Signature brand color

**Terracota de sistema — `#C65D45`**. É a cor proprietária da transição: quente, técnica e memorável sem parecer agressiva.
