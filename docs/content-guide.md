# Guia de conteúdo

Regras de escrita do site, em português e em inglês. Em caso de conflito, a ordem é: confidencialidade, verdade, lei e acessibilidade, clareza, voz do produto, brevidade.

## Quatro vozes

Antes de escrever, dizer de que camada é o texto. Se não se souber, o texto está por reescrever.

| Camada | Onde | Voz |
|---|---|---|
| A. Interface | Menus, botões, formulários, erros, filtros, ajuda, página 404 | Neutra, exacta, breve. Não persuade |
| B. Estúdio | Início, estúdio, convites ao contacto, «Este site» | Simples, natural e directa, na primeira pessoa quando fala do João, excepto na biografia, que está na terceira. Informa, não vende |
| C. Caso | Narrativa dos casos de estudo | Factual, de par para par |
| D. Produto | Textos dentro das galerias e dos protótipos | A voz do próprio produto |

### Vozes de produto

- **Galeria global.** A legenda descreve o que se vê na imagem, nas três linhas. O carro não é do cliente: não inventar números, funções nem prémios. Nunca sugerir velocidade, perigo ou distracção.
- **Carpool.** Cuida da pessoa, como uma boa recepção de hotel. Primeiro o que se pode fazer, depois a regra. Uma má notícia traz o facto, o motivo e as alternativas. «Disponível» quer dizer que o carro pode sair.
- **Intraday.** Para quem planeia sob pressão. Um aviso diz o que mudou, onde, desde quando e o que fazer. Fila e hora antes da explicação. O sistema assume o que faz. Nunca prometer precisão.

## Glossário

| Conceito | PT | EN |
|---|---|---|
| Lista de trabalhos | Trabalho | Work |
| Um trabalho | Caso de estudo | Case study |
| Convite ao contacto | Contacte-me | Contact me |
| Ir para a lista, no corpo da página | Ver o trabalho | See the work |
| Unidade da galeria | Tile | Tile |
| Campos do tile | Overline, título, descrição | Overline, headline, description |
| Carro do serviço interno | Carro | Car |
| Reserva | Reserva | Booking |
| O sistema olha para os dados | Verificação | Check |
| O sistema substitui a previsão | Reforecast (o) | Reforecast |
| Previsão original, guardada para comparar | Baseline | Baseline |
| O que pode correr mal | Edge cases | Edge cases |
| Quem trabalha e quando | Horário | Schedule |

### Etiquetas de evidência

| PT | EN |
|---|---|
| Dados medidos | Measured data |
| Evidência de pesquisa | Research evidence |
| Requisito | Requirement |
| Interpretação | Interpretation |
| Contexto do projecto | Project context |
| Interface reconstruída | Reconstructed interface |
| Interface reconstruída, textos revistos | Reconstructed interface, revised text |
| Exploração de design | Design exploration |
| Ilustrativo | Illustrative |
| Estimativa | Estimate |

### Termos de UX

Os termos correntes ficam em inglês nos dois idiomas, com a explicação num tooltip na primeira vez. O texto de cada tooltip está em `src/content/glossary.ts`.

| Usar em português | Não usar |
|---|---|
| product design, product designer | design de produto, designer de produto |
| UX research | pesquisa com utilizadores |
| UI design | design de interfaces |
| service design | design de serviço |
| contextual inquiry | inquérito contextual |
| heuristic evaluation | avaliação heurística |
| edge cases | imprevistos |
| UX writing | escrita de interface |
| mental model | modelo mental |
| reforecast (masculino: «o reforecast») | reprevisão, reprever |
| baseline | referência, quando se fala da previsão original |
| overline | antetítulo |
| focal point | ponto de foco |
| swipe | deslize |
| wireframe | esquema, quando se fala dos ecrãs |

Mantêm-se em português as palavras correntes: cartão, ecrã, botão, protótipo, componente, entrevista, testes de usabilidade.

Com tooltip: UX research, Product design, Service design, UI design, Design system, Contextual inquiry, Heuristic evaluation, Persona, Mental model, Edge case, High-fidelity, Wireframe, Tile, Overline, Focal point, CMS, Contact centre, Fila / Queue, Reforecast, Baseline, Flag, Back-office / Back office, WCAG, MB WAY, Commit, e as etiquetas de evidência dos casos.

## Como escrever um caso

Cada caso lê-se como um manual de instruções: o que é, para quem, como foi feito e em que estado está. Quem não é designer tem de perceber tudo.

1. **O título diz o que está na secção.** Sem slogans, contrastes de efeito («X, não Y»), jogos de palavras, metáforas nem perguntas retóricas.
2. **O mais importante vem primeiro.** Depois a explicação, depois o pormenor.
3. **Uma ideia por frase.** Em regra, até 20 palavras. Voz activa e sujeito claro.
4. **Factos em vez de adjectivos.** Se a frase continua verdadeira sem o adjectivo, corta-se o adjectivo.
5. **Diz quem fez.** Primeira pessoa do singular para o trabalho do João. Se foi uma equipa, diz equipa. Nunca «nós» nem «o autor».
6. **Diz porquê.** Numa decisão de design, a razão vem na mesma frase ou na seguinte.
7. **Um conceito, um nome.** A mesma palavra do princípio ao fim do caso.
8. **Sem frases de fecho.** Se a última frase só resume ou embeleza, apaga-se.
9. **Não inventar.** Nenhum facto, número, resultado ou motivo que não esteja documentado.
10. **Dizer o que foi feito.** O caso não lista o que falta, o que não se sabe, o que ficou em aberto nem quando o João saiu do projecto. Um facto por confirmar não se afirma: omite-se. As estimativas, os alvos, as propostas e as etiquetas de evidência continuam identificados como tal.

Teste para cada frase: podia estar num anúncio? Se sim, reescreve-se. Diz alguma coisa que o leitor não sabia? Se não, apaga-se.

### Tooltips

- Explicam palavras. No texto, `[[id|texto visível]]`, com o `id` de `glossary.ts`.
- Cada termo marca-se uma vez por caso, na primeira vez que aparece em texto corrido. Nunca em títulos, botões, links, `alt`, `meta` nem dentro das interfaces reconstruídas.
- Só têm informação complementar. O que é preciso para perceber a frase fica na frase.

### Notas

- Dizem de onde vem um número. No texto, `[^id]`. O texto da nota está em `notes`, no conteúdo do caso, pela ordem em que aparecem na página.
- Cada nota fica no primeiro sítio onde o facto aparece. Se a ressalva já está visível ao lado, não se repete.
- «Estimativa», «Requisito» e a frase do caso anonimizado ficam sempre na página, nunca só na nota.

`marks.test.ts` verifica as marcas, as notas e as palavras retiradas.

## Regras de interface

- Um destino tem um nome, e um nome tem um destino.
- Um botão é um verbo e um objecto. Nunca «Saber mais», «Clique aqui», «Ver mais», «Submeter» ou «OK».
- Um erro diz o que aconteceu e como resolver, junto do campo, sem culpar e sem apagar o que se escreveu.
- As etiquetas estão sempre visíveis. Um campo que pode ficar vazio diz «(opcional)».
- Todos os estados têm texto, e um botão inactivo explica porquê.
- O texto alternativo diz o que a imagem acrescenta. Uma imagem decorativa tem `alt=""`.
- O nome acessível contém o texto visível, sem o repetir.

## Página de caso

Os seis casos seguem o mesmo modelo.

1. Título a dois tons e imagem principal. A legenda diz que o caso é anónimo, que a interface foi reconstruída e que imagens são geradas por IA.
2. Resumo de quatro linhas: O que é e para quem, O meu papel, Como foi feito, Estado actual. No computador cabe no primeiro ecrã.
3. O caso, em capítulos. Cada um abre com o assunto e um facto, uma ideia por texto e o tipo de evidência em palavras.
4. Contas, método, tabelas, edge cases e estimativas ficam em blocos que abrem.
5. As notas, o caso seguinte e o contacto.

Neste modelo os ícones são só para controlos: reproduzir, parar, abrir, fechar.

## Ícones

- Um ícone acompanha o texto, nunca o substitui, e é sempre decorativo (`aria-hidden`). As excepções são os botões pequenos com nome acessível: tema, menu, mais e menos, subir, descer e eliminar.
- Entra quando diz algo que de outra forma só se percebia pela cor, pelo peso da letra ou pelo hover (erro, aviso, estado, linha que é ligação), ou quando torna a acção reconhecível (reproduzir, fechar, copiar, enviar, mudar de língua, sair do site).
- O mesmo ícone quer dizer sempre o mesmo.
- Não entra em títulos, em texto corrido, no índice dos casos nem nos ecrãs «Como estava».

## Língua

- Português europeu, ortografia anterior a 1990, meses com maiúscula. Tratamento por «você» implícito: Escolha, Carregue.
- Inglês britânico, também no vocabulário: rota, biscuits, car park, mobile, diary.
- Nenhuma das línguas é tradução da outra, mas os factos são os mesmos. Mudam no mesmo commit.
- 1,6 em português e 1.6 em inglês. Horas em 24 horas. Algarismos para dados.
- Maiúscula só no início. Títulos sem ponto final, excepto no `Headline` a dois tons, que são duas frases.
- Um título descreve o que a secção contém. Sem slogans, aforismos, jogos de palavras nem perguntas retóricas. Teste: lido sozinho, no índice, diz o que lá está.
- Sem travessões, pontos de exclamação ou emojis.
- O estúdio é uma pessoa: evitar «nós» e «a nossa equipa».
- Não usar: inovador, revolucionário, solução, experiência única, excelência, à medida, alavancar, capacitar, robusto, intuitivo, sem falhas, elevar, desbloquear, de ponta, encantador, nem as formas inglesas.

## O que não se toca

- Citações de participantes e requisitos citados. Pode melhorar-se a tradução ao lado.
- Os ecrãs «Como estava» do Carpool. São evidência, com os defeitos que tinham.
- Os números e os limites de cada caso. Não se arredondam nem se extrapolam. «Desenhada para» não é «usada em».
- Uma estimativa nunca passa por resultado: tem a etiqueta, mostra as hipóteses e fica fora da capa. As contas estão em `src/content/estimates.ts`.

## Confidencialidade

- Nenhum cliente, sub-marca, modelo, produto interno ou equipa interna em textos, código, nomes de ficheiros, commits ou metadados.
- Um pormenor inocente pode identificar quando se junta a outros. Preferir totais a listas, e a função ao nome do fornecedor.
- A lista de termos vive fora do repositório, em `../blocklist.txt`.

## Conteúdo de demonstração

- Nenhuma página anuncia que um nome, um preço ou um dado foi inventado. `copy-audit.test.ts` verifica-o.
- Nos casos de clientes diz-se uma vez, na abertura, que o caso é anonimizado e que os dados não são os do cliente.
- Um exemplo nunca é apresentado como cliente, resultado ou testemunho. O que está por lançar diz-se por lançar.
