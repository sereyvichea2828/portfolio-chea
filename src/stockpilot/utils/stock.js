// Pure stock rules. The pages and the agent both use these, so they can never disagree.
import { addDays, toDateKey } from './date.js';

export const STATUS = Object.freeze({ OK: 'ok', LOW: 'low', OUT: 'out' });

export function getStatus(product) {
  if (product.quantity <= 0) return STATUS.OUT;
  return product.quantity <= product.reorderLevel ? STATUS.LOW : STATUS.OK;
}

export function stockValue(products) {
  return products.reduce((sum, item) => sum + item.quantity * item.unitCost, 0);
}

/** Days of stock left at the average daily usage, or null when the item is not being used. */
export function daysOfStockLeft(product) {
  return product.dailyUsage > 0 ? product.quantity / product.dailyUsage : null;
}

/** Order enough to reach twice the reorder level, plus what gets used while waiting. */
export function suggestedOrderQuantity(product, leadTimeDays) {
  const target = product.reorderLevel * 2 + Math.ceil(product.dailyUsage * leadTimeDays);
  return Math.max(target - product.quantity, 0);
}

/** Groups every low or out-of-stock product by supplier. `skipIds` = already on order. */
export function buildPurchaseOrders(products, suppliers, skipIds = new Set()) {
  return suppliers
    .map((supplier) => {
      const lines = products
        .filter(
          (item) => item.supplierId === supplier.id && getStatus(item) !== STATUS.OK && !skipIds.has(item.id),
        )
        .map((item) => {
          const quantity = suggestedOrderQuantity(item, supplier.leadTimeDays);
          return {
            productId: item.id,
            name: item.name,
            sku: item.sku,
            quantity,
            unitCost: item.unitCost,
            total: roundMoney(quantity * item.unitCost),
          };
        });

      return { supplierId: supplier.id, lines, total: roundMoney(lines.reduce((sum, line) => sum + line.total, 0)) };
    })
    .filter((order) => order.lines.length > 0);
}

/** Best-selling products over the last `days` days (today included). */
export function rankTopSellers(movements, products, { days = 30, limit = 5, today = new Date() } = {}) {
  const since = toDateKey(addDays(today, -(days - 1)));
  const units = new Map();

  for (const row of movements) {
    if (row.date >= since && row.sold > 0) units.set(row.productId, (units.get(row.productId) ?? 0) + row.sold);
  }

  return products
    .filter((item) => units.has(item.id))
    .map((item) => ({
      productId: item.id,
      name: item.name,
      units: units.get(item.id),
      revenue: roundMoney(units.get(item.id) * item.price),
    }))
    .sort((a, b) => b.units - a.units || b.revenue - a.revenue)
    .slice(0, limit);
}

/** Total stock in and out for each day, oldest first. */
export function dailyTotals(movements) {
  const byDate = new Map();

  for (const row of movements) {
    const total = byDate.get(row.date) ?? { date: row.date, in: 0, out: 0 };
    total.in += row.in;
    total.out += row.out;
    byDate.set(row.date, total);
  }

  return [...byDate.values()].sort((a, b) => a.date.localeCompare(b.date));
}

export function roundMoney(value) {
  return Math.round(value * 100) / 100;
}
