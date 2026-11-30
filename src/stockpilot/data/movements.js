// FAKE DATA — 30 days of stock movements, generated with a fixed seed so the demo
// looks the same on every load. Dates end "today" so "this week" always works.
//
// Each row: { date, productId, in, out, sold }
//   out  = everything that left the shelf
//   sold = the part that was sold to customers (0 for supplies)
import { PRODUCTS } from './products.js';
import { addDays, toDateKey } from '../utils/date.js';

export const HISTORY_DAYS = 30;

/** Small deterministic random generator (mulberry32). */
function seededRandom(seed) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createMovementHistory(today = new Date()) {
  const random = seededRandom(2026);
  const rows = [];

  for (let daysAgo = HISTORY_DAYS - 1; daysAgo >= 0; daysAgo -= 1) {
    const date = addDays(today, -daysAgo);
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;

    PRODUCTS.forEach((item, index) => {
      const demand = item.dailyUsage * (isWeekend ? 1.25 : 1) * (0.7 + random() * 0.6);
      // Rounding by chance keeps slow movers (e.g. 0.3 a day) from always being zero.
      const out = Math.floor(demand + random());
      // Each product gets a delivery every few days, staggered so deliveries spread out.
      const deliveryEvery = 5 + (index % 3);
      const delivered = (daysAgo + index) % deliveryEvery === 0 ? Math.round(item.dailyUsage * deliveryEvery) : 0;

      rows.push({
        date: toDateKey(date),
        productId: item.id,
        in: delivered,
        out,
        sold: item.sellable ? out : 0,
      });
    });
  }

  return rows;
}
