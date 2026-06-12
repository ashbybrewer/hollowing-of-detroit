# The Hollowing of Detroit

*Wing IV · City Biographies · The War Room Atlas · 1900–2025*

**[▶ Open the live visualization](https://ashbybrewer.github.io/hollowing-of-detroit/)**

1.85 million at the 1950 peak down to 630,000 — arsenal, exodus, unmaking.

## What you're looking at

The American century compressed into one city: Detroit's rise to Arsenal of Democracy, the 1950 peak, then the long hollowing — white flight, plant closures, the 1967 uprising, bankruptcy, and the partial return. Population, industry, and the urban footprint tracked decade by decade.

## How to explore

Drag the slider through 125 years. Era panels narrate each phase; the footprint map shows the city emptying from the inside out.

## Sourced vs. modeled

Every figure on the board is labeled for what it is. Archival and census-derived numbers carry **SOURCED**; constructed indices, interpolations, and forecasts carry **MODELED**. The line is never blurred.

## Build

The entire piece is one self-contained `index.html` — React 18 and all data inlined, only fonts load from a CDN. No servers, no API keys, no install. Open it anywhere, it runs forever.

The original JSX source lives in `src/`. To rebuild from source, use the esbuild pipeline in [war-room-atlas](https://github.com/ashbybrewer/war-room-atlas):

```
node build/build.mjs src/<file>.jsx
```

## Authorship

Designed and directed by **William Brewer** (Nashville, Tennessee). Built in collaboration with AI (Anthropic's Claude). The research direction, historical judgment, error-catching, and product decisions are the human contribution — the framing says so honestly, because that honesty is the point.

Part of [**The War Room Atlas**](https://github.com/ashbybrewer/war-room-atlas) — interactive instruments for reading power.

Licensed MIT — free to use, adapt, and teach with.
