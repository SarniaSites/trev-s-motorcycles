# Trev's

Website draft for Trev's (motorcycle gear, attended fuel and a corner shop), Route du Passeur, Vale, Guernsey. Built by Sarnia Sites.

- Draft: https://sarniasites.github.io/trev-s-motorcycles/
- Visual editor: https://sarniasites.github.io/trev-s-motorcycles/studio/ (edit the words, prices and photos on the page itself)
- Simple editor: https://trevs-motorcycles.sanity.studio/ (forms only, same content)
- Sanity project `1rp1zhdp`, dataset `production`, organisation Sarnia Sites

## How it works
Plain HTML pages, made by one script from content in Sanity. Each visit also fetches the latest published content, so an edit shows up on a refresh without a rebuild. If Sanity can't be reached, visitors see the copy that was built into the page.

| Path | What it is |
|---|---|
| `src/site.mjs` | Site facts, header, footer, head tags, search data. Writes every page |
| `src/pages.mjs` | The pages |
| `src/content.js` | How products, hours, reviews and the rest are drawn. Used by the build, by visitors' browsers and by the visual editor |
| `src/js/` | `main.js` menu and motion, `cms.js` live content, `gear.js` filters and item window, `editor.js` visual editor only |
| `src/input.css` | The design |
| `data/content.json` | Snapshot of the published content, used at build time |
| `_studio/` | Source of the visual editor. Built into `studio/` |

    npm install
    npm run build                              # pages, CSS and scripts from the snapshot
    npm run build:live                         # the same, after refreshing the snapshot from Sanity
    npm run studio                             # rebuild the visual editor after changing _studio/
    FORM_EMAIL=name@example.com npm run build  # switch the forms on

## Brand
Everything comes from his A-board and shop sign. Blue `#1841A9`, yellow `#F8D81A`, dark navy `#0B1430`. The slanted apostrophe in TREV'S is the shape used for buttons, photo edges, list markers, quote marks and the menu. League Spartan for headings, Albert Sans for text, both self-hosted.

Every photo is Trev's own, from his Facebook page or his current website. There are no stock photos.
