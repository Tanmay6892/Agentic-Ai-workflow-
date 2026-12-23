# Zadex Design System

Design tokens and 70 Angular components on the Spartan UI pattern, Vega style.

| Folder | Contents |
|---|---|
| `zadex/project/` | The design system: `tokens.json` (light and dark), guidelines, per-component docs and previews, compiled bundle |
| `zadex/preview/` | Browsable preview (`index.html`, open in a browser), its generator and tests |
| `zadex-ng/` | Angular source and build scripts |

## Build

```sh
cd zadex-ng
npm ci
bash build_bundle.sh      # writes zadex-ng/out/components
npm test                  # bundle, forms build and 267 browser checks (Python + Playwright)
cd ../zadex && node preview/build.mjs
```

`zadex/project/tokens.json` is the source of truth for tokens. The tests in `zadex/preview/` need Python with Playwright and run from the `zadex` folder.

## Known gaps

- No manual screen-reader testing (NVDA, JAWS, VoiceOver). Accessibility is checked with axe, keyboard tests, a focus-visibility pass and a 320px reflow pass.
- Code block has no syntax highlighting (stock Spartan has none either).
- `hlm-chart` draws one series; compose `tanstack-chart` with `hlmChart` for more.
- Date picker covers single dates; Spartan's range, multi-select and month-year variants are not built.
- The animation (`duration-*`, `easing-*`) and `size-*` tokens are not yet variables in the Figma file.

See `NOTICE.md` for third-party attribution.
