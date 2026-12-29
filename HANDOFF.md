# Handoff

## What Trev can change himself
Products (photos, price, was price, freebies, sizes, sold out), coal and groceries, fuel and optional pump prices, opening hours, one-off days like bank holidays, a notice bar with an end date, reviews, questions, and the words on each page. The layout, headings and big photos stay fixed.

## Check with Trev
- [ ] Opening hours. The site uses his December 2026 Facebook posts (Mon to Fri 8 to 1 and 2.30 to 4.30, Sat 9 to 3, Sun 10 to 12). His current website says something different.
- [ ] Offer prices and stock. They were copied from his current website.
- [ ] The "What are you filling?" picker on the fuel page: motorbikes, petrol cars and classics to unleaded, diesel cars and vans to either diesel, diesel boats, tractors and diggers to marine gas oil. The list is `DRIVES` in `src/content.js`.
- [ ] Who is on the BMW in the old photo on the About page.
- [ ] Which email address the forms should go to, and that contact@trevs.co.uk is the one to show.
- [ ] "Oldest bike shop in Guernsey still run by the people who started it" comes from his own post.
- [ ] That he's happy for his and Wendy's names, and his photos, to be on the About page.

## Before it goes live
- [ ] Build with `FORM_EMAIL` set and send a test form. Until then the forms ask people to ring.
- [ ] Set the real domain in `src/site.mjs`, then `npm run build:live` and `npm run studio`.
- [ ] `_redirects` sends his old addresses (/products, /services, /contact-us) to the new pages on Cloudflare Pages.
- [ ] Invite Trev to the Sanity project, or transfer it to an organisation he owns.
- [ ] trevs.co.uk is already allowed in Sanity. Remove sarniasites.github.io and localhost afterwards.
- [ ] His old Sanity project (`xum790zr`) and live site haven't been touched. Keep them until he's happy.

## Left out on purpose
Personal posts, old promotions and the anniversary hoodie (no photo of it yet). Two reviews were shortened.
