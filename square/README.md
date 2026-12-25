# Connecting the store to Square

The website shows the shop and the basket. Square takes the card, sends the receipt and deposits the money.
`worker.js` is the small piece in between. It keeps the Square key off the public website.

Status: checked against a stand-in for Square, not yet against a real Square account. Do the sandbox run below first.

1. **Square account** for the studio, with its bank account linked.
2. **Items in Square**, each with a price and a SKU that matches the website:
   - Goods: `p|` + id, plus `|` + size if it has sizes. Example: `p|tote`, `p|rose-tee|M`. Ids are in `data/catalog.js`.
   - Class seats: `e|` + id + `|` + date. Example: `e|sp-jan|2027-01-14`. Ids are in `data/events.js`.
   - Turn on stock tracking. For a class, set the count to the number of seats. For goods, set how many are in the shop.
3. **Sales tax** in Square, applied to the items it covers. Ask the studio's accountant which classes and shipping charges are taxable.
4. **Square developer key**: at developer.squareup.com, make an application and copy its sandbox token and location id.
5. **Cloudflare Worker**: create one, paste in `worker.js`, and set:

| Name | Value |
| --- | --- |
| `SQUARE_TOKEN` | The Square access token, saved as a secret. Never put it in this repository. |
| `SQUARE_LOCATION` | The Square location id |
| `SQUARE_ENV` | `sandbox` to test, `production` for real sales |
| `SITE_URL` | The full address of the shop page, with no `?` |
| `SHIPPING_CENTS` | `600`. Keep it the same as `shipping` in `data/catalog.js` |

6. Put the worker's address in `checkout.endpoint` in `data/catalog.js`.
7. Buy something with a Square sandbox test card, then switch the token, location and `SQUARE_ENV` to production and make one small real purchase and refund it.

## Good to know

- Prices live in both `data/catalog.js` and Square. If they differ, checkout stops and asks the buyer to refresh, so change both.
- Stock is checked when the buyer goes to pay. Two people paying for the last seat in the same few minutes can both get through, so refund one or squeeze in a chair.
- Gift cards need Square's own eGift card page. The sample gift card in the shop works in practice mode only, so swap it for a link to that page before going live.
