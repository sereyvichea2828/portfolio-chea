# StockPilot

An inventory and stock manager with an AI assistant side panel, built as a **front-end only demo**.

> **Everything here is fake.** The shop, products, suppliers, contacts and sales history are invented.
> There is no backend, no database and no API key. The assistant is **simulated**: it follows
> hand-written rules and is not a language model. Nothing is saved, and reloading starts over.

## Project goal

Show what it feels like when a stock system has an assistant that can do things, not only chat:
ask a question or give an instruction, watch each tool it calls, see the tables and charts change,
and check which data the answer came from.

## Features

- **Dashboard:** total items, low stock, out of stock and stock value; a 30-day stock movement line chart;
  top sellers for the last 7 days; low-stock alerts.
- **Inventory:** search, sort and filter; OK / Low / Out status with icon, word and colour; edit quantities inline.
- **Suppliers:** lead time, contact details and the products each one supplies.
- **Reorder:** draft purchase orders grouped by supplier with totals. **Approve** is a mock: it shows a message,
  marks the items as on order, and sends nothing.
- **Assistant:** side panel on wide screens (collapsible), bottom sheet on phones and tablets. Shows a typing
  indicator, a chip for each tool call, the answer, and a **Data used** list.
- Khmer (the default) and English, light mode using the portfolio's blue palette. Reloading the page restores the demo data.
- Keyboard accessible: skip link, labelled controls, visible focus, `aria-sort` on table headers,
  a text table behind each chart, and reduced-motion support.

Theme, language and whether the panel is open are remembered in the browser. Demo data never is.

## Tech stack

Vue 3 (`<script setup>`) · Vite · Tailwind CSS 4 · Pinia · Vue Router · vue-i18n ·
Chart.js · Lucide icons · Vitest

## Run and build

StockPilot is part of the portfolio app and lives at **`/stockpilot`**. It is only downloaded when
someone opens that address. Run these from the project root:

```bash
npm install
npm run dev       # then open /stockpilot
npm test          # assistant tests (tests/stockpilot/)
npm run build     # builds the portfolio and StockPilot together
```

It deploys with the portfolio (Docker + nginx). The security headers in `security-headers.conf` apply to it too.

## Folder structure

```
src/stockpilot/
  StockPilotLayout.vue   header, pages and assistant panel
  stockpilot.css         theme; every name starts with "sp-" so the portfolio is not affected
  agent/        parser.js · match.js · text.js · tools.js · engine.js · responses.js
  components/   layout/ · ui/ · dashboard/ · inventory/ · suppliers/ · reorder/ · agent/
  composables/  charts, filters, media query, reset, assistant
  data/         fake shop, suppliers, products, 30 days of stock movements
  i18n/         English and Khmer
  stores/       inventory · assistant (chat) · ui (toasts, panel)
  utils/        stock rules shared by the pages and the assistant, dates, formatting
  views/        the four pages
```

Routes are defined in `src/router/index.ts`.

## How the assistant works

```
message → parser.js → engine.js → tools.js → Pinia store → responses.js → answer
          (intent)    (plan)      (read/change)             (text + data used)
```

1. **Parser** (`parser.js`): keyword and regex rules find the intent, quantity, time period and product words.
2. **Matching** (`match.js`, `text.js`): exact names and aliases first, then partial names, then small typos.
   It never picks between several products and never swaps in a "close enough" one; it asks.
3. **Engine** (`engine.js`): calls the tools one by one. Each call becomes a visible chip.
4. **Tools** (`tools.js`):

| Tool | What it does | Changes data? |
| --- | --- | --- |
| `getLowStock()` | Items above 0 and at or below the reorder level | No |
| `getOutOfStock()` | Items at 0 | No |
| `searchProduct(name)` | Fuzzy product lookup | No |
| `updateStock(product, ±qty)` | Adds or removes stock and records it in today's history | **Yes** |
| `forecastStockout(product)` | Days left = quantity ÷ daily usage, compared with supplier lead time | No |
| `draftPurchaseOrder()` | Groups low and out items by supplier and totals the cost | Marks the drafts as prepared by the assistant |
| `topSellers(period)` | Best sellers today, in 7 days or in 30 days | No |
| `supplierInfo(name)` | One supplier, the fastest or slowest, or all of them | No |

5. **Responses** (`responses.js`): writes the reply in the current language and lists the data used.

Draft order quantity = `2 × reorder level + ceil(daily usage × lead time) − current stock`.

### Safety rules

Because `updateStock` really changes data, the assistant changes nothing when:

- the message is a question ("did we receive 50 cups?"),
- it is negative ("we didn't sell 5 croissants", "don't sell…"),
- it is a plan or a "what if" ("we might receive 50 cups tomorrow"),
- it has more than one number, or a decimal, zero or very large number,
- it would take stock below zero,
- the product is unknown or ambiguous (it asks which one), or the quantity is missing (it asks how many).

These are keyword rules, so unusual phrasing can still be misread. Check the tool chip after any change.
The assistant cannot undo a change; edit the quantity or reload the page.

## Example prompts

| Prompt | What happens |
| --- | --- |
| What's running low? | Lists low items |
| How many days until we run out of milk? | Forecast and whether to order now |
| We received 50 coffee cups | Adds 50 to Coffee Cups 12oz |
| Reorder everything below minimum | Drafts orders by supplier |
| Which supplier is slowest? | Shows the longest lead time |
| What sold best this week? | Top five for the last 7 days |
| Show out-of-stock items | Lists items at 0 |
| Sell 5 croissants | Removes 5 and records the sale |

Also try: `who supplies milk?`, `how much oat milk do we have?`, `sell 500 croissants` (refuses: not enough
stock), `we received 20 cups` (asks which cups), `sell 5 banana bread` (asks, does not guess).
In Khmer, use the suggestion chips or similar wording. The assistant understands far less Khmer than English.

## Future: Live mode with the real Claude API via a small backend

Not built. This is how it could work later:

1. **Never put an API key in this front end.** Anything shipped to the browser is public.
2. Add a small backend (for example a serverless function) with one route such as `POST /api/chat`.
   It keeps the key in an environment variable and calls the Claude Messages API with the official SDK.
3. Describe the existing tools to Claude as tool definitions (name, description, JSON input schema).
   Claude replies with `tool_use` blocks; the app runs the matching function from `tools.js`, returns a
   `tool_result`, and repeats until Claude gives a final answer. This replaces `parser.js` and the planning
   in `engine.js`; the tools, tool chips and "Data used" list can stay.
4. With real data, the store would move to a database, and the **server** must check every change: validate
   inputs, require sign-in, ask the user to confirm before stock or orders change, keep an audit log, and
   rate-limit requests to control cost.
5. Keep this rule-based mode as the offline demo.
