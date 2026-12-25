# Rosey Creative Studio website models

Three models of the new site, sharing one calendar, one catalog and one set of code.

| File | Idea |
| --- | --- |
| `model-1-one-page.html` | Everything on one simple page |
| `model-2-calendar-first.html` | The month calendar is the home screen |
| `model-3-studio-and-shop.html` | Separate pages, price estimator, full shop |

## Changing things

- **Calendar:** `data/events.js`, one line per event. Weekly events need one line in total.
- **Prices, products in stock, booking times:** `data/catalog.js`.
- **Shirts to pick for a quote:** the list of styles is `tools/styles.txt`. `data/sanmar.js` holds their colors, sizes and photo addresses and is made from SanMar's product list by `python3 -I tools/sanmar.py path/to/SanMar_SDL_DS.csv` (needs Pillow). Download a fresh list from sanmar.com under Resources, SanMar Data Library. That file holds wholesale prices, so never add it to this repository. The settings are in `data/blanks.js`.
- **Checkout:** `shared/checkout.js`. Shipping, tax and the Square address are at the top of `data/catalog.js`.
- **Look:** each model's own `<style>` block. Shared structure is in `shared/core.css`.

There is no build step. Open a file through any web server, for example `npx serve`.

## Still to connect

- Checkout runs in practice mode and takes no money. `square/README.md` has the steps to connect it to Square.
- Shirt quotes run in practice mode. Put a form address in `endpoint` at the top of `data/blanks.js` to have them emailed to the studio.
- The shirt list is a snapshot of SanMar's product list from December 2026, with photos served by SanMar. It is not a live feed, so run the tool again when colors change. Live stock, and S&S's own catalog, need the studio's S&S API key and SanMar web services login.
- Booking requests and RSVPs do not send anything yet.
- Prices, products and events marked `sample: true` are placeholders. The Tuesday Creative Container and the ten Winter of Workshops Saturdays are real; the workshops still need times, prices and registration.
- `img/logo*.svg` were traced from a small copy of the logo. Replace them with the original artwork.
- Photos were captured from the current site at reduced size. Replace them with the originals.
