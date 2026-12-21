# Sistema tipográfico

Duas famílias da Florian Karsten Typefaces e mais nenhuma.

| Papel | Família | Onde |
| --- | --- | --- |
| Interface e produto | **FK Grotesk Neue** | navegação, corpo, componentes, botões, labels, metadados, tabelas, dashboards, gráficos, mockups interativos |
| Editorial | **FK Roman Standard** | títulos hero (`.type-display`), capas dos casos (`.cp-cover__title`, `.ix-hero__title`), menu móvel, destaque das notas do Intraday (`.ix-notes__lede`), apartes em itálico (`.type-italic`) |

A serifa aparece no máximo uma vez por ecrã acima da dobra. Os títulos de secção (H1–H6) são Grotesk.
Para abrir um momento editorial num H1/H2 usa-se `.type-serif`, com parcimónia.

## Carregamento

- `src/app/fonts.css` declara os `@font-face` (importado no topo de `globals.css`). Sem `next/font`: o build não depende de os ficheiros existirem.
- Ficheiros esperados em `public/fonts/fk/`:

| Ficheiro | Peso | Estilo |
| --- | --- | --- |
| `FKGroteskNeue-Regular.woff2` | 400 | normal |
| `FKGroteskNeue-Italic.woff2` | 400 | italic |
| `FKGroteskNeue-Medium.woff2` | 500 | normal |
| `FKGroteskNeue-Bold.woff2` | 700 | normal |
| `FKRomanStandard-Regular.woff2` | 400 | normal |
| `FKRomanStandard-Italic.woff2` | 400 | italic |
| `FKRomanStandard-Medium.woff2` | 500 | normal |

- `font-display: swap`. Só se declaram os sete cortes usados; o browser descarrega apenas os que a página renderiza.
- Se a licença vier com outros nomes, alterar só os `url()` em `fonts.css`.

## Licença

As duas famílias são comerciais. Publicar no site exige a **licença Web** da Florian Karsten (por domínio/visualizações), comprada pelo estúdio.
Os ficheiros de teste (trial) não podem ser publicados. Não guardar os ficheiros desktop (OTF) no repositório.
Enquanto não houver licença, `public/fonts/fk/` fica vazio e o site usa os fallbacks abaixo.

## Fallback

```css
--font-sans:  "FK Grotesk Neue", "FK Grotesk Neue Fallback", "Helvetica Neue", Arial, system-ui, sans-serif;
--font-serif: "FK Roman Standard", "FK Roman Standard Fallback", Georgia, "Times New Roman", serif;
```

As faces `… Fallback` são fontes do sistema com `size-adjust` e `ascent/descent-override` para a troca não mexer o layout.
Valores medidos com `npm run fonts:check` (texto PT contra Arial e Times New Roman). Ao instalar os ficheiros licenciados, correr de novo e colar em `fonts.css`.

## Escala e tokens

Fluida entre 360 e 1440 px (`clamp`). Pesos: Grotesk 400/500/700, Roman 400/500. Nenhum outro peso é permitido (há teste).

| Token | Tamanho | Altura de linha | Tracking | Peso | Família |
| --- | --- | --- | --- | --- | --- |
| Display `--t-display` | 40 → 76 px | 1.02 | −0.022em | 400 | Roman |
| H1 `--t-h1` | 34 → 56 px | 1.06 | −0.02em | 500 | Grotesk |
| H2 `--t-h2` | 26 → 36 px | 1.12 | −0.015em | 500 | Grotesk |
| H3 `--t-h3` | 21 → 26 px | 1.2 | −0.01em | 500 | Grotesk |
| H4 `--t-h4` | 18 → 20 px | 1.3 | 0 | 500 | Grotesk |
| H5 `--t-h5` | 16 px | 1.4 | 0 | 500 | Grotesk |
| H6 `--t-h6` | 14 px | 1.4 | 0.01em | 700 | Grotesk |
| Body large `--t-body-lg` | 18 → 20 px | 1.5 | 0 | 400 | Grotesk |
| Body `--t-body` | 16 → 17 px | 1.6 | 0 | 400 | Grotesk |
| Body small `--t-body-sm` | 14 px | 1.5 | 0 | 400 | Grotesk |
| Caption `--t-caption` | 13 px | 1.4 | 0.005em | 400 | Grotesk |
| Overline `--t-overline` | 12 px, maiúsculas | 1.25 | 0.08em | 500 | Grotesk |
| Label `--t-label` | 13 px | 1.4 | 0.01em | 500 | Grotesk |
| Data `--t-data` | 14 px | 1.25 | 0 | 400 | Grotesk, `tnum` |
| Data large `--t-data-lg` | 28 → 40 px | 1 | −0.015em | 500 | Grotesk, `tnum` |

Classes: `.type-display`, `.type-h1`…`.type-h6`, `.type-body-lg`, `.type-body`, `.type-body-sm`, `.type-caption`, `.type-overline`, `.type-data`, `.type-data-lg`, `.type-serif`, `.type-italic`.
As classes antigas (`.type-heading`, `.type-lede`, `.type-corpo`, `.type-nota`, `.type-label`, `.type-meta`) e os tokens `--fs-*` são aliases para a escala nova.

## OpenType

- Corpo: `kern`, `liga`, `calt`, algarismos proporcionais.
- Dados (`.type-data*`, `table`, `time`, metadados, anos, numeração, todos os mockups): `tabular-nums lining-nums`.
- Overline: `case` (pontuação ajustada a maiúsculas).
- `npm run fonts:check` diz que features existem de facto em cada ficheiro; as que faltarem degradam sem erro.

## Cobertura de glifos

`npm run fonts:check` falha se algum ficheiro não tiver: ASCII, `ÁÀÂÃÇÉÊÍÓÔÕÚÜ áàâãçéêíóôõúü`, aspas curvas, `« »`, travessões, `…`, `·`, `€`, `º ª`, `°`, `×`, `→ ↗`.
### Resultado com os ficheiros trial (21/12/2026)

Os ficheiros recebidos são **trial** (`FK Grotesk Trial`, `FK Roman Standard Trial`, licença “Personal Use Only” de um site de terceiros). Não estão no repositório nem podem ser publicados.
Serviram só para pré-visualizar localmente e medir métricas. Resultado:

- **Acentos PT: inutilizáveis.** Os códigos `ÁÀÂÃÇÉÊÍÓÔÕÚÜ áàâãçéêíóôõúü` existem, mas o desenho é a letra sem acento (“tendências” aparece “tendencias”). O script detecta isto.
- Em falta no trial (Grotesk): # $ % & * + < = > @ ^ _ | ~ « » … · • € º ª ° × → ↗, e sem `tnum`/`lnum`.
- Em falta no trial (Roman): o mesmo, mais `" ‘ ’ “ ”`.
- O trial da Grotesk é a “FK Grotesk”, não a “FK Grotesk Neue”. A licença a comprar deve ser da família pedida.

Estes cortes são típicos de versões trial; confirmar com `npm run fonts:check` nos ficheiros licenciados. Enquanto um glifo faltar, o browser usa o fallback só para esse carácter.

## Regras

- Não usar a serifa em UI, labels, dados ou mockups.
- Itálico só em `.type-italic`, uma frase de cada vez.
- Display nunca acima de 76 px; capas dos casos até 96 px.
- `src/content/typography.test.ts` impede outras famílias, outros pesos e eixos variáveis antigos.
