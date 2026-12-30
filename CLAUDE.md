@AGENTS.md
@README.md

# Working here

- Fresh checkout: run `npm ci` first. The Next.js docs that `AGENTS.md` points to live in `node_modules`.
- A Stop hook (`.claude/hooks/verify.mjs`) runs lint, `tsc` and tests when `src/` or `docs/` changed. Fix the code or copy, never the guard tests, unless asked.
- Pushing to `main` deploys to production on Vercel. Work on a branch and open a PR.

## Content and design

- Every copy change goes in both `pt.ts` and `en.ts`. Portuguese and English routes have different slugs: use the `*_PATH` maps in `src/lib/i18n.ts`, never hardcoded links.
- `docs/tipografia.md` is the type system: Apfel Grotezk, weights 400 and 600, six sizes through the `--t-*` tokens. Inter and weight 500 only inside the interfaces rebuilt in the cases. Section and page openings use `src/components/Headline.tsx`.
- The case studies share one page skeleton (`src/components/case`). The global gallery is on the new model (`model.tsx`: headline, picture, a summary of four lines, chapters that open with `Headline`, detail in `More`); the other five still use `CaseStudy` and `Section` from `blocks.tsx` until they move. The ids in `contents.items` must match the order of the sections on the page. Each case is one continuous page with one index (`CaseIndex`): beside the text on wide screens, a fixed bar with the native picker on phones. One `<Part>` per entry in `contents.parts`, whose id is that of its first section. `pieces` lists the topics of the parts that have several.

## Which skill to use

Several installed plugins overlap. Prefer:

- Existing screen that needs polish: `unslop`, keeping the current identity and type system.
- New page or section: `frontend-design`.
- Large feature: `superpowers:brainstorming`, then `superpowers:writing-plans`. Skip both for small edits.
- Bug: `superpowers:systematic-debugging`.
- Visual change: check it in a browser at mobile and desktop widths, in light and dark themes, in `/pt` and `/en`.
- Slow page or accessibility: `chrome-devtools-mcp:debug-optimize-lcp`, `chrome-devtools-mcp:a11y-debugging`.
- Before a PR: `code-review`.
