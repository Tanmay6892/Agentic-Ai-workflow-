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
npm test                  # bundle, forms build and 114 browser checks (Python + Playwright)
cd ../zadex && node preview/build.mjs
```

`zadex/project/tokens.json` is the source of truth for tokens. The tests in `zadex/preview/` need Python with Playwright and run from the `zadex` folder.

## Known gaps

- Date picker does not use the Spartan brain `date-picker` primitive; Accordion and Select still expose some `brn` directives.
- Disabled opacity is written as `.48` instead of `opacity-48`; motion and some sizes are not tokenised.
- Chart, Data table, Scroll area and Code block are simpler than stock Spartan.
- No full accessibility audit or dark-mode visual check yet.

See `NOTICE.md` for third-party attribution.
