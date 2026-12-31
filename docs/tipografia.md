# Sistema tipográfico

A letra do site é a **Apfel Grotezk**, do Collletttivo. A hierarquia vem do tamanho, da cor e do espaço.

As interfaces reconstruídas dentro dos casos mantêm a **Inter**, com que foram desenhadas. A regra está em `globals.css`, no selector que redefine `--font-sans` com `--font-ui`.

## Carregamento e licença

- As duas são servidas a partir de `src/fonts`, com `next/font/local`, em `src/lib/fonts.ts`. A Apfel é pré-carregada. A Inter só se descarrega onde aparece.
- Licença das duas: SIL Open Font License 1.1. Os textos estão em `src/fonts`.
- A Apfel cobre o português completo, com `« »`, `…`, `€`, `º` e `ª`. Não tem `→`, itálico nem algarismos tabulares. As letras que faltam vêm da Inter.

## Pesos

400 no texto e 600 nos títulos, nos botões e na ênfase. A Apfel não tem 600: o ficheiro Bold ocupa esse lugar. O peso 500 existe só nas interfaces reconstruídas.

Excepção: os temas de sub-marca da Galeria global, que mostram outra marca e não a do estúdio. Desportiva em 800 itálico, luxo em 200 (título) e 300 (tiles).

## Seis tamanhos

Fluidos entre 360 e 1440 px, em `src/app/globals.css`. `typography.test.ts` impede um sétimo.

| Token | Tamanho | Uso |
| --- | --- | --- |
| `--t-headline` | 28 → 48 px | `Headline` e títulos de secção |
| `--t-heading` | 24 → 36 px | Títulos secundários e números grandes |
| `--t-title` | 21 → 26 px | H3 |
| `--t-lead` | 18 → 20 px | Texto de abertura, H4 |
| `--t-body` | 16 → 17 px | Texto corrido e botões |
| `--t-small` | 14 px | Notas, legendas e etiquetas |

`--ui-label` (13 px) é só para as interfaces reconstruídas.

## Headline a dois tons

`src/components/Headline.tsx`: o assunto e o contexto na mesma linha, com o mesmo tamanho e o mesmo peso. Só muda a cor, de `--ink` para `--ink-2`.

- Usa-se na abertura e nas secções de cada caso, no caso seguinte, no contacto, em «Este site» e em «Privacidade».
- Não se usa em H3, tabelas, botões, legendas nem texto corrido.
- O assunto tem 1 a 3 palavras. O contexto descreve o que a secção contém, até cerca de 12 palavras. A frase lê-se bem sem a cor.

## Cor do texto

| Token | Amarelo (`.on-yellow`) | Claro | Escuro |
| --- | --- | --- | --- |
| `--bg` | `#ffff50` | `#ffffff` | `#0a0a0a` |
| `--ink` | `#0a0a0a`, 18,6:1 | `#0a0a0a`, 19,8:1 | `#f5f5f7`, 18,2:1 |
| `--ink-2` | `#5c5c1a`, 6,6:1 | `#6e6e73`, 5,1:1 | `#a1a1a6`, 7,7:1 |
