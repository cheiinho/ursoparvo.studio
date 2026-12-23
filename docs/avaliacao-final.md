# Avaliação final: portefólio, Carpool e Intraday Reforecasting

Data: 21 de Dezembro de 2026. Branch `claude/dazzling-goodall-hq56zq`.

Convenções deste relatório:

- **Observado**: visto no site, no código ou nos conteúdos publicados.
- **Investigação real**: consta do material de investigação dos projectos.
- **Inferência**: conclusão minha a partir do observado.
- **Hipótese**: por validar.
- Severidade segundo a escala 0 a 4 do Nielsen Norman Group:
  - 0: não é problema;
  - 1: cosmético;
  - 2: menor;
  - 3: maior;
  - 4: catastrófico.
  - A severidade combina frequência, impacto e persistência.
  - Fonte: https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/

---

## A. Resumo executivo

**O que foi analisado:**

- todo o site (11 páginas, em PT e EN);
- os dois casos de estudo e os seus conteúdos;
- os 10 mockups interactivos;
- o código e os testes.

**O que mudou:**

- **Arquitectura:** o site passou de uma página com dois links para um portefólio com duas secções, Produto e Gráfico, com navegação persistente no cabeçalho.
- **Homepage:** apresenta cada caso com contexto, problema e natureza do trabalho, tirados dos próprios casos.
- **Mockups:**
  - todos têm agora um guia "Como explorar" sempre visível;
  - um script verificou 22 comportamentos e confirmou que cada passo do guia corresponde ao que a interface faz.
- **Proposta de medição e validação:** os dois casos ganharam uma secção marcada como Proposta, com:
  - métricas, cada uma com fórmula e fonte de dados;
  - um plano de teste com utilizadores;
  - no Intraday, um modelo de acompanhamento contínuo com clientes.
- **Acessibilidade:** foram encontradas e corrigidas três falhas reais:
  - nome acessível do link do logótipo;
  - perda de foco ao fechar as notificações;
  - um controlo falso.

**Estado final:**

- **Casos de produto:** sólidos na honestidade da evidência e na demonstração interactiva.
- **Principal fraqueza:** continua a ser a ausência de validação com utilizadores reais, que não se pode resolver sem investigação nova.
- **Secção Gráfico:** existe como estrutura, mas está vazia porque não há projectos publicados. Não inventei nenhum.

---

## B. Diagnóstico

### B.1 Portefólio

| # | Problema | Evidência (observado) | Afectados | Sev. | Estado |
|---|---|---|---|---|---|
| P1 | A homepage era uma lista de dois links sem enquadramento | Linhas com título e uma frase, sem contexto, problema ou papel | Recrutadores, clientes | 3 | Resolvido: cartões editoriais com contexto, problema e natureza |
| P2 | Não havia navegação por secções; Produto e Gráfico só existiam na homepage | Cabeçalho com logótipo, tema e "+" | Todos os visitantes | 3 | Resolvido: navegação Produto · Gráfico com `aria-current` |
| P3 | O nome acessível do logótipo não continha o texto visível (WCAG 2.5.3) | axe `label-content-name-mismatch` em todas as páginas | Utilizadores de comando por voz | 3 | Resolvido: o nome vem do texto visível e o urso é decorativo |
| P4 | A secção Gráfico não tem trabalho publicado | Nenhum projecto `graphic` nos dados | Clientes de identidade | 3 | **Aberto**: falta conteúdo real |
| P5 | O caso Intraday só existe em inglês | Rota só em `/en` | Visitantes PT | 2 | Resolvido: versão PT completa em `/pt/trabalho/intraday-reforecasting`, incluindo a interface do mockup |
| P6 | Os títulos de achados e de cenas não usavam Sfizia | Inspecção visual | Coerência visual | 1 | Resolvido |

### B.2 Carpool

| # | Problema | Evidência | Afectados | Sev. | Estado |
|---|---|---|---|---|---|
| C1 | Os mockups não diziam o que explorar nem onde clicar | Só havia a legenda por baixo | Visitantes do portefólio | 3 | Resolvido: guia numerado em cada achado |
| C2 | O botão "Reservar a partir de 22 Set" estava desactivado sem razão associada | `aria-disabled` sem descrição | Leitores de ecrã | 2 | Resolvido: `aria-describedby` aponta para o aviso da regra |
| C3 | Duas vistas ("Como estava" na Disponibilidade e nas Regras) são imagens fixas, sem controlos | Código: componentes estáticos | Visitantes | 1 | Mitigado: o guia diz que é uma imagem fixa |
| C4 | Não havia plano de validação nem métricas | O caso terminava em "Próximos passos" | Avaliadores de UX | 3 | Resolvido: secção Proposta |
| C5 | As recomendações nunca foram testadas com utilizadores | **Investigação real**: só pesquisa, sem teste de soluções | Credibilidade | 3 | **Aberto**: plano proposto, sem execução |

### B.3 Intraday Reforecasting

| # | Problema | Evidência | Afectados | Sev. | Estado |
|---|---|---|---|---|---|
| I1 | Abas "Handle time" e "Staff" pareciam funcionais mas não faziam nada | `aria-hidden`, sem acção | Visitantes (controlo falso) | 3 | Resolvido: substituídas pelo rótulo da métrica mostrada |
| I2 | Fechar as notificações com o botão perdia o foco para o `body` (WCAG 2.4.3) | Script: o foco não voltava ao sino; só o Escape o devolvia | Utilizadores de teclado | 3 | Resolvido |
| I3 | Os mockups não tinham instruções de exploração | Havia só uma linha "↓ olhe para…" | Visitantes | 3 | Resolvido: guia por cena |
| I4 | Faltavam métricas, plano de teste e acompanhamento com clientes | O caso terminava em "Not documented" | Avaliadores, PMs | 3 | Resolvido como Proposta |
| I5 | O botão "Preview" está desactivado no protótipo | Material: o que mostrava não está documentado | Visitantes | 1 | Mantido: a razão é visível ao lado |
| I6 | Validação real com 3 empresas clientes, sem registo do que mudou | **Investigação real**: só a contagem existe | Credibilidade | 3 | **Aberto**: o material não existe |
| I7 | Não há métrica nem resultado de precisão | O alvo vem do brief; o resultado não está documentado | Credibilidade | 3 | Aberto: medição proposta, sem dados |

---

## C. Decisões de design

1. **Produto e Gráfico como secções de primeiro nível.**
   - O mandato pede a separação.
   - Porque as rotas são `/produto` e `/grafico`: a homepage passa a ser uma porta de entrada e não o único índice, e o site pode crescer sem mudar a arquitectura.
2. **Cartões com contexto, problema e natureza, e um único link (o título) cuja área cobre o cartão.**
   - Assim o leitor de ecrã ouve "Carpool, link" e não o cartão inteiro, e o cartão inteiro continua clicável.
3. **A capa do cartão usa a cor do produto e o tipo de trabalho, não o nome.**
   - A primeira versão repetia o título e partia "Intraday Reforecasting" na capa.
4. **Os guias de exploração ficam sempre visíveis, acima do mockup, e não em hover.**
   - Respondem aos requisitos de tacto, teclado e WCAG 1.4.13.
   - Cada passo nomeia um controlo que existe e diz o que acontece depois.
5. **Retirar controlos falsos em vez de os implementar.**
   - O protótipo original só tinha volume.
   - Implementar "Handle time" e "Staff" seria inventar comportamento.
6. **A secção de métricas e validação está marcada "Proposta" e não tem números.**
   - Assim não se confunde o que é proposto com resultados alcançados.
7. **Aprovação antes de aplicar a reprevisão: rejeitada como modo por omissão.**
   - Contradiz o brief, em que a nova previsão é a previsão.
   - Atrasaria a correcção que justifica a funcionalidade.

---

## D. Investigação e evidência

**Evidência disponível (investigação real):**

- **Carpool:**
  - inquérito contextual;
  - 5 entrevistas, com contagens de reservas e anulações por participante;
  - avaliação heurística;
  - personas.
- **Intraday:**
  - requisitos e brief;
  - protótipo de alta fidelidade;
  - uma nota posterior de que houve feedback de 3 empresas clientes, sem registo das sessões.

**Lacunas:**

- nenhum dos projectos tem testes de usabilidade das soluções;
- não há métricas de produto;
- não se sabe se o Intraday foi lançado.

**Métodos propostos, nas secções Proposta dos casos:**

- **Intraday:**
  - teste moderado remoto com tarefas e pensamento em voz alta;
  - 5 a 8 planeadores de pelo menos 3 empresas;
  - first-click test como seguimento barato.
- **Carpool:**
  - teste moderado com tarefas, com 5 pessoas que reservam para lazer e 5 para trabalho (dois grupos, porque a investigação encontrou duas tarefas);
  - diário de duas semanas de reservas reais;
  - entrevistas à equipa da frota.
- **Dimensão da amostra:** com cerca de 5 participantes por grupo, encontra-se a maior parte dos problemas de um grupo de utilizadores. Fonte: https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/

### Avaliação heurística (as 10 heurísticas de Nielsen aplicadas às soluções exploradas)

Fonte: https://www.nngroup.com/articles/ten-usability-heuristics/

| Heurística | Intraday (solução) | Carpool (exploração) |
|---|---|---|
| 1. Visibilidade do estado | Forte: faixa de estado (Watching → Forecast updated), banner no início e no fim | Forte: estado de carga e hora de pronto; aviso de anulação com motivo |
| 2. Correspondência com o mundo real | Boa: período, fila e fuso da conta. Risco: "anomaly" e "reforecast" são termos do sistema (hipótese a testar na tarefa 1) | Boa: começa por "quando precisa do carro" |
| 3. Controlo e liberdade | Parcial: não há "não mudar nada" registável. Proposto: "Reviewed, no change" | Boa: lista de espera e alternativas |
| 4. Consistência | Boa: o mesmo aviso no banner e nas notificações | Boa: o mesmo padrão em todos os achados |
| 5. Prevenção de erros | Boa: nenhum parâmetro de detecção exposto | Forte: a regra aparece antes de Reservar |
| 6. Reconhecimento em vez de memória | Forte: a linha anterior fica visível ao lado da nova | Forte: as reservas futuras aparecem por omissão |
| 7. Flexibilidade e eficiência | Parcial: sem atalhos nem modo manual (o material menciona um, mas não o mostra) | Parcial: não há reserva recorrente para trabalho (hipótese) |
| 8. Estética e minimalismo | Boa, depois de retirar as abas falsas | Boa |
| 9. Ajudar a recuperar de erros | N/A: o fluxo não tem erros do utilizador | Forte: anulação com alternativas |
| 10. Ajuda e documentação | Fraca: não há explicação de porque a reprevisão correu (só fila e período) | Adequada |

Achado heurístico principal, ainda aberto e de severidade 3:

- No Intraday, o planeador vê o que mudou e onde, mas não porquê.
- A explicação da causa, por exemplo "o volume real ficou X% acima durante N períodos", ficou fora porque os limiares não estavam definidos no brief.
- Está registado no caso como limite, não como solução.

---

## E. Métricas (resumo; definição completa em cada caso)

| Projecto | Métrica | Fórmula | Fonte |
|---|---|---|---|
| Intraday | Ganho de precisão após uma reprevisão | WAPE(baseline) − WAPE(nova), nos períodos depois da execução | Previsão, baseline (já guardado) e reais |
| Intraday | Alcance do aviso | Execuções com aviso aberto antes do período ÷ execuções | Log de eventos |
| Intraday | Tempo até ao período | Mediana de (período aberto − execução concluída) | Log de eventos |
| Intraday | Decisão após a execução | (Alterações + "sem alteração" registadas) ÷ execuções | Log de horários |
| Intraday | Filas activas e desligadas | Filas ligadas ÷ elegíveis; desligadas por mês | Log de configuração |
| Carpool | Tempo até uma reserva utilizável | Mediana de (confirmação − 1.ª pesquisa), por motivo | Logs |
| Carpool | Pesquisas que acabam em reserva | Sessões com reserva ÷ sessões com pesquisa | Logs |
| Carpool | Anulações pelo serviço | Anuladas pelo serviço ÷ reservas; antecedência mediana | Reservas com motivo |
| Carpool | Recusas por regra | Recusas ÷ tentativas | Log de erros |
| Carpool | Devolução real face à planeada | Mediana da diferença; percentagem atrasada | Horas reais (hoje não registadas) |

**Instrumentação mínima:** eventos de execução, aviso aberto, problema aberto, período aberto, alteração de horário e mudança de configuração, cada um com o id da execução.

**Linha de base:** as primeiras 4 semanas depois de activar a instrumentação, antes de qualquer alteração.

**Alvos:** não defini nenhum. Não existe fundamento para os definir, excepto o alvo de precisão do brief do Intraday.

---

## F. Intraday Reforecasting: análise operacional

**Tempo real.** O que a solução já mostra:

- o estado do sistema (5 fases), a fila, o período afectado e a hora;
- a distinção entre previsão, reais e previsão anterior (linha tracejada), com tabela alternativa.

O que falta:

- **Incerteza:** não é representada. Uma banda de confiança seria inventar dados do modelo.
- **Explicação da causa:** em falta (ver D).
- **Hora da última verificação:** visível no estado. A hora da última execução só aparece no aviso.

**Acompanhamento com clientes.** A tabela "Following it with customers once live", no caso, avalia 6 mecanismos:

| Mecanismo | Veredicto |
|---|---|
| Registo de execuções | Recomendado |
| "Reviewed, no change" | Recomendado |
| Feedback "foi útil?" | Recomendado, pequeno |
| Aprovação prévia | Rejeitada como omissão |
| Comentários | Adiados |
| Revisões de design com empresas clientes e registo de decisões | Recomendadas para o processo de design |

**Ciclo de validação proposto:**

1. Recolha: eventos e feedback por execução.
2. Revisão semanal: alcance, tempo até ao período e ganho de precisão, por fila.
3. Triagem: o que é problema de interface, de modelo ou de operação.
4. Decisão registada: o que muda e porquê.
5. Alteração.
6. Nova medição contra a linha de base.

---

## G. Implementação

| Área | Alteração | Ficheiros |
|---|---|---|
| Arquitectura | Secções Produto e Gráfico; 4 rotas novas; `aria-current` no cabeçalho | `src/app/[lang]/{produto,product,grafico,graphic}`, `PublicShell.tsx`, `lib/i18n.ts` |
| Homepage | Cartões editoriais com factos documentados; entrada própria para Gráfico | `app/[lang]/page.tsx`, `components/WorkIndex.tsx`, `data/projects.ts` |
| Índices | Página Produto (cartões) e página Gráfico (estrutura sem projectos inventados) | `components/SectionPages.tsx` |
| Mockups | Guia "Como explorar" em 10 mockups | `components/case/MockGuide.tsx`, conteúdos `explore` |
| Mockups | Abas falsas removidas; foco devolvido ao sino; razão do botão desactivado | `ForecastSurface.tsx`, `WfmApp.tsx`, `CarpoolScenes.tsx` |
| Casos | Secção Proposta: métricas, plano de teste e ciclo com clientes | `components/case/Proposal.tsx`, conteúdos `proposal` |
| Tipografia | Sfizia nos títulos de achados e de cenas | `carpool.css`, `intraday.css` |
| Removido | `ProjectGrid.tsx`, substituído por `WorkIndex.tsx` | |

---

## H. Acessibilidade

**Testes efectuados:**

| Teste | Âmbito | Resultado |
|---|---|---|
| axe-core (WCAG 2.0, 2.1 e 2.2 A/AA e boas práticas) | 11 páginas × 2 larguras (1440, 390) × tema claro e escuro × 2 estados dos mockups = 88 execuções | 0 violações depois das correcções. Antes: 88, todas a mesma falha P3 |
| Reflow (WCAG 1.4.10) | 11 páginas a 320 px | Sem deslocamento horizontal da página. As tabelas da Proposta deslocam-se dentro de uma região focável e com nome |
| Teclado (WCAG 2.1.1, 2.4.3, 2.4.7) | Homepage: ordem de tabulação. Mockups: 22 interacções por script | Ordem lógica, foco visível em todos os elementos testados, foco gerido ao navegar para o período |
| Comportamento dos guias | 22 passos verificados contra a interface | 22 correspondem |
| Consola | Todas as execuções | Sem erros |

**Conformidade por critério (apenas os verificados):**

| Critério | Estado |
|---|---|
| 1.1.1 Conteúdo não textual | Verificado: o urso é decorativo; os gráficos têm resumo e tabela |
| 1.3.1 Informação e relações | Verificado pelo axe: tabelas com `th` e `scope`, `dl`, cabeçalhos |
| 1.4.3 Contraste | Verificado pelo axe, nos temas claro e escuro |
| 1.4.10 Reflow | Verificado a 320 px |
| 1.4.13 Conteúdo em hover | Nenhuma informação depende de hover |
| 2.1.1 Teclado | Verificado por script nos mockups |
| 2.4.3 Ordem do foco | Corrigido (I2) |
| 2.4.7 Foco visível | Verificado |
| 2.5.3 Rótulo no nome | Corrigido (P3) |
| 2.5.8 Tamanho do alvo | Verificado pelo axe; controlos do site com 44 px |
| 4.1.2 Nome, função, valor | Verificado pelo axe |

**Limitações. Não declaro conformidade integral com WCAG 2.2 AA porque:**

- não testei com leitores de ecrã reais (NVDA, VoiceOver, TalkBack): o contentor não os tem;
- não testei ampliação de texto a 200% isolada, só o reflow;
- não testei modos de contraste forçado do Windows;
- não fiz testes com pessoas com deficiência.

---

## I. Avaliação final (1 a 5)

Critérios:

| Nota | Significado |
|---|---|
| 1 | Ausente |
| 2 | Presente mas fraco |
| 3 | Adequado |
| 4 | Forte, com lacunas identificadas |
| 5 | Referência, sem lacunas relevantes |

| Critério | Carpool | Intraday | Portefólio | Evidência |
|---|---|---|---|---|
| Clareza do problema | 5 | 4 | n/a | O Carpool mostra o problema com dados por participante. O Intraday descreve-o bem, mas a causa de cada execução fica por explicar |
| Profundidade de investigação | 4 | 2 | n/a | O Carpool tem 4 métodos. O Intraday tem requisitos e feedback não registado |
| Fundamentação das decisões | 4 | 4 | n/a | Cada decisão tem evidência marcada |
| Honestidade da evidência | 5 | 5 | 5 | Etiquetas de evidência; testes automáticos contra afirmações proibidas |
| Validação | 2 | 2 | n/a | Só planos; nenhum teste de soluções |
| Mockups interactivos e explicativos | 4 | 5 | n/a | Guias verificados. O Carpool tem 2 vistas fixas |
| Acessibilidade | 4 | 4 | 4 | 0 violações axe. Sem teste com leitor de ecrã real |
| Arquitectura e navegação | n/a | n/a | 4 | Secções claras. Gráfico vazio |
| Identidade da homepage | n/a | n/a | 3 | Tipografia e cartões com intenção. A frase de posicionamento é curta e não há imagem de marca para além do urso |
| Prontidão para crescer | n/a | n/a | 4 | Adicionar um projecto é uma entrada em `data/projects.ts` |

**Leitura:** os casos competem pela honestidade e pela qualidade da demonstração. Perdem em validação, e isso só se resolve com investigação nova. O portefólio perde enquanto Gráfico estiver vazio.

---

## J. Problemas por resolver

| Prioridade | Problema | Porque fica aberto | O que é preciso |
|---|---|---|---|
| Alta | Secção Gráfico sem projectos | Não há trabalho gráfico no repositório; inventar está excluído | Imagens e textos de 3 a 6 projectos reais |
| Alta | Nenhuma solução testada com utilizadores | Exige participantes reais | Executar os planos propostos |
| Média | Sem teste com leitor de ecrã real | Sem ferramentas no contentor | Sessão manual com NVDA ou VoiceOver |
| Média | Explicação da causa de cada reprevisão | Os limiares do modelo não estão documentados | Definição do modelo; depois, desenho |
| Baixa | Tabelas da Proposta deslocam-se na horizontal em mobile | Escolha de legibilidade; a região é acessível | Vista empilhada por linha em ecrãs estreitos |
| Baixa | Duas vistas "Como estava" do Carpool são fixas | São reconstruções de ecrãs sem controlos relevantes | Nenhuma: estão assinaladas como fixas |
| Baixa | Comparação com referências de mercado | Não pesquisei portefólios de terceiros nesta sessão | Revisão dirigida de 5 a 8 casos de referência |

**Nota sobre referências.**

- Pentagram, Wolff Olins e Nielsen Norman Group foram pedidos como referência.
- Só usei fontes do Nielsen Norman Group (URLs acima). Não as reabri nesta sessão.
- Não atribuo princípios à Pentagram nem à Wolff Olins, porque não os verifiquei nas fontes.

---

## K. Fecho, 23 de Dezembro de 2026

O autor disse que não tem mais dados. O que estava aberto fica assim:

| Ponto | Como fica |
|---|---|
| Resultados que os projectos não mediram | Uma estimativa por caso, com etiqueta e hipóteses à vista (`src/content/estimates.ts`). Não substitui a lista do que não se sabe |
| Testes com utilizadores | Continuam por fazer ou sem registo. Não se inventam participantes nem conclusões |
| Secção Gráfico | Saiu do site. Volta quando houver projectos reais |
| Galeria a 320 px | Corrigido: os campos do protótipo tinham perdido o estilo com a saída do formulário de contacto, e a lista de imagens alargava a página |
| Contraste dos botões com o rato por cima | Corrigido nos ecrãs reconstruídos |
| Alvos pequenos | Corrigidos no Carpool, na Galeria e no Intraday. No simulador do Quiosque, a área de toque passa o contorno do botão no telemóvel. A letra continua pequena, porque o ecrã está à escala |
| Leitores de ecrã, Safari e Firefox | Por testar, e dito em «Este site» |
