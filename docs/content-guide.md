# Guia de conteúdo

Regras de escrita do site, em português e em inglês. Em caso de conflito, a ordem é: confidencialidade, verdade, lei e acessibilidade, clareza, voz do produto, brevidade.

## Quatro vozes

Antes de escrever, dizer de que camada é o texto. Se não se souber, o texto está por reescrever.

| Camada | Onde | Voz |
|---|---|---|
| A. Interface | Menus, botões, formulários, erros, filtros, ajuda, página 404 | Neutra, exacta, breve. Não persuade |
| B. Estúdio | Início, estúdio, convites ao contacto, «Este site» | Simples, natural e directa, na primeira pessoa quando fala do João. Informa, não vende |
| C. Caso | Narrativa dos casos de estudo | Factual, de par para par |
| D. Produto | Textos dentro das galerias e dos protótipos | A voz do próprio produto |

### Vozes de produto

- **Galeria global.** Frases curtas, sem superlativos, pessoas antes da tecnologia, um pormenor concreto. O antetítulo dá o nome à parte, o título tem 2 a 5 palavras, a descrição fala do que se vê. O carro não é do cliente: não inventar números, funções nem prémios. Nunca sugerir velocidade, perigo ou distracção.
  - Comum: serena, frases inteiras.
  - Desportiva: tensa, muito curta, verbos.
  - Luxo: baixa, táctil, poucas palavras.
- **Carpool.** Cuida da pessoa, como uma boa recepção de hotel. Primeiro o que se pode fazer, depois a regra. Uma má notícia traz o facto, o motivo e as alternativas. «Disponível» quer dizer que o carro pode sair.
- **Intraday.** Para quem planeia sob pressão. Um aviso diz o que mudou, onde, desde quando e o que fazer. Fila e hora antes da explicação. O sistema assume o que faz. Nunca prometer precisão.

## Glossário

| Conceito | PT | EN |
|---|---|---|
| Lista de trabalhos | Trabalho | Work |
| Um trabalho | Caso de estudo | Case study |
| Convite ao contacto | Contacte-me | Contact me |
| Ir para a lista, no corpo da página | Ver o trabalho | See the work |
| Limites do que se conhece | O que não se sabe | What is not known |
| Unidade da galeria | Tile | Tile |
| Campos do tile | Antetítulo, título, descrição | Overline, headline, description |
| Carro do serviço interno | Carro | Car |
| Reserva | Reserva | Booking |
| O sistema olha para os dados | Verificação | Check |
| O sistema substitui a previsão | Reprevisão | Reforecast |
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

## Regras de interface

- Um destino tem um nome, e um nome tem um destino.
- Um botão é um verbo e um objecto. Nunca «Saber mais», «Clique aqui», «Ver mais», «Submeter» ou «OK».
- Um erro diz o que aconteceu e como resolver, junto do campo, sem culpar e sem apagar o que se escreveu.
- As etiquetas estão sempre visíveis. Um campo que pode ficar vazio diz «(opcional)».
- Todos os estados têm texto, e um botão inactivo explica porquê.
- O texto alternativo diz o que a imagem acrescenta. Uma imagem decorativa tem `alt=""`.
- O nome acessível contém o texto visível, sem o repetir.

## Página de caso

O modelo está na Galeria global. Os outros casos passam para ele um a um.

1. Título a dois tons e imagem principal. A legenda diz que o caso é anónimo, que a interface foi reconstruída e que imagens são geradas por IA.
2. Resumo de quatro linhas: problema, papel, o que foi feito, resultado. No computador cabe no primeiro ecrã.
3. O caso, em capítulos. Cada um abre com o assunto e um facto, uma ideia por texto e o tipo de evidência em palavras.
4. Contas, método, tabelas, imprevistos e estimativas ficam em blocos que abrem.
5. O que não se sabe, o caso seguinte e o contacto.

Neste modelo os ícones são só para controlos: reproduzir, parar, abrir, fechar.

## Ícones

- Um ícone acompanha o texto, nunca o substitui, e é sempre decorativo (`aria-hidden`). As excepções são os botões pequenos com nome acessível: tema, menu, mais e menos, subir, descer e eliminar.
- Entra quando diz algo que de outra forma só se percebia pela cor, pelo peso da letra ou pelo hover (erro, aviso, estado, linha que é ligação), ou quando torna a acção reconhecível (reproduzir, fechar, copiar, enviar, mudar de língua, sair do site).
- O mesmo ícone quer dizer sempre o mesmo. O índice dos casos tem um por tipo de parte.
- Não entra em títulos, em texto corrido, nas divisões de cada parte do índice nem nos ecrãs «Como estava».

## Língua

- Português europeu, ortografia anterior a 1990, meses com maiúscula. Tratamento por «você» implícito: Escolha, Carregue.
- Inglês britânico.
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
