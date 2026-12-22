# Sistema tipográfico

Uma família: **Inter** (variável, com eixo de tamanho óptico), servida por `next/font/google` em `src/lib/fonts.ts`.
A hierarquia vem do tamanho, do peso e do espaçamento. Não há segunda família.

## Carregamento e licença

- `next/font/google` descarrega a Inter no build e serve-a do próprio domínio (sem pedidos ao Google em runtime). Subset `latin` pré-carregado e `latin-ext` só quando faz falta. O itálico vem num ficheiro à parte, sem pré-carregamento. `display: swap`.
- `next/font` gera um fallback com métricas ajustadas (Arial), por isso a troca não mexe no layout.
- Licença: SIL Open Font License 1.1. Uso livre na web, incluindo uso comercial.
- Cobertura: a Inter tem os acentos PT completos (`ÁÀÂÃÇÉÊÍÓÔÕÚÜ áàâãçéêíóôõúü`), aspas curvas, `« »`, `…`, `€`, `º ª`.

## Fallback

```css
--font-sans: var(--font-inter), "Inter", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
```

## Pesos

400 texto · 500 UI, labels e títulos de secção · 600 display e ênfase. Nenhum outro (há teste).

Excepção: os temas de sub-marca da Galeria global, que mostram outra marca e não a do estúdio. Desportiva em 800 itálico, luxo em 200 (título) e 300 (tiles). Só em `[data-line]`, em `gallery.css`.

## Escala e tokens

Fluida entre 360 e 1440 px (`clamp`), em `src/app/globals.css`.

| Token | Tamanho | Altura de linha | Tracking | Peso |
| --- | --- | --- | --- | --- |
| Display `--t-display` | 40 → 76 px | 1.02 | −0.035em | 600 |
| H1 `--t-h1` | 34 → 56 px | 1.06 | −0.028em | 500 |
| H2 `--t-h2` | 26 → 36 px | 1.12 | −0.02em | 500 |
| H3 `--t-h3` | 21 → 26 px | 1.2 | −0.012em | 500 |
| H4 `--t-h4` | 18 → 20 px | 1.3 | 0 | 500 |
| H5 `--t-h5` | 16 px | 1.4 | 0 | 500 |
| H6 `--t-h6` | 14 px | 1.4 | 0.01em | 600 |
| Body large `--t-body-lg` | 18 → 20 px | 1.5 | 0 | 400 |
| Body `--t-body` | 16 → 17 px | 1.6 | 0 | 400 |
| Body small `--t-body-sm` | 14 px | 1.5 | 0 | 400 |
| Caption `--t-caption` | 13 px | 1.4 | 0.005em | 400 |
| Overline `--t-overline` | 12 px, maiúsculas | 1.25 | 0.08em | 500 |
| Label `--t-label` | 13 px | 1.4 | 0.01em | 500 |
| Data `--t-data` | 14 px | 1.25 | 0 | 400, `tnum` |
| Data large `--t-data-lg` | 28 → 40 px | 1 | −0.015em | 500, `tnum` |

Classes: `.type-display`, `.type-h1`…`.type-h6`, `.type-body-lg`, `.type-body`, `.type-body-sm`, `.type-caption`, `.type-overline`, `.type-data`, `.type-data-lg`, `.type-italic`.
As classes antigas (`.type-heading`, `.type-lede`, `.type-corpo`, `.type-nota`, `.type-label`, `.type-meta`) e os tokens `--fs-*` são aliases da escala.

## OpenType

- Corpo: `kern`, `liga`, `calt`, `cv11` (a de um só andar), tamanho óptico automático.
- Dados, tabelas, `time`, anos, numeração e mockups: `tabular-nums lining-nums`.
- Overline: `case`.
