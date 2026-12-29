# Trev's

Website draft for Trev's (motorcycle gear, attended fuel and a corner shop), Route du Passeur, Vale, Guernsey. Built by Sarnia Sites.

- Draft: https://sarniasites.github.io/trev-s-motorcycles/
- Visual editor: https://sarniasites.github.io/trev-s-motorcycles/studio/ (edit the words, prices and photos on the page itself)
- Editor on Sanity: https://trevs-motorcycles.sanity.studio/ (forms only until `npm run studio:deploy` has been run once, then the full visual editor)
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
Black, white and a warm grey, with one accent: the blue of the TREV'S sign on the building, a little brighter so it works on screens (`#1F50CC`, and `#8FB0FF` for small marks on dark photos). Buttons fill from the bottom on hover. The small slanted mark is the apostrophe from the sign.

Every page has the same entrance: the hero photo fades up out of black once it has loaded, then the headline, text and buttons follow.

Type is Hubot Sans, self-hosted. The numbers and capital I come from its sister font Mona Sans, because Hubot's zero has a slash through it.

## Photos
Full-screen photos have a portrait crop (`-tall.webp`) that phones use.

Stock, from Unsplash (free licence), all in `images/stock/`. Swap these if Trev gets better ones of his own:

| File | Where |
|---|---|
| `nozzle` | Fuel page hero, home tile |
| `filling` | Home fuel section, coal page band |
| `visor` | Bike gear hero, home tile, fuel page band |
| `coal` | Coal page hero, home band |
| `ducati` | Special orders hero, home tile |
| `garage` | Bike gear page band |

Logos in `images/logos/` came from Trev's current website. The supplier logos are in Sanity, so he can change them.

Everything in `images/shop/` is Trev's own, from his Facebook page or his current website. The home hero is `front`: to swap it, replace `front.webp`, `front-sm.webp` (900px wide) and `front-tall.webp` (portrait, for phones). The Contact hero is `doorway`.

## Publish the editor
`npm run studio:deploy` signs you in to Sanity in the browser, then puts the visual editor at trevs-motorcycles.sanity.studio. Run it again after changing anything in `_studio/`. The website address it shows is `SITE` in `_studio/sanity.config.js`.
