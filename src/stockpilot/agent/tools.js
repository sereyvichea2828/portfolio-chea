// The tools the assistant can call. Each one reads or really changes the Pinia store.
import { matchProducts } from './match.js';
import { addDays, toDateKey } from '../utils/date.js';
import { daysOfStockLeft } from '../utils/stock.js';

export const PERIOD_DAYS = { today: 1, week: 7, month: 30 };

export function createTools(inventory) {
  const find = (productId) => inventory.productById.get(productId);

  return {
    getLowStock() {
      return [...inventory.lowStock];
    },

    getOutOfStock() {
      return [...inventory.outOfStock];
    },

    searchProduct(name) {
      return matchProducts(name, inventory.products);
    },

    /** delta > 0 adds stock, delta < 0 removes it. Refuses to go below zero. */
    updateStock(productId, delta, reason) {
      return { ...inventory.adjustStock(productId, delta, reason), product: find(productId), delta };
    },

    forecastStockout(productId, today = new Date()) {
      const product = find(productId);
      const days = daysOfStockLeft(product);
      const supplier = inventory.supplierById(product.supplierId);

      return {
        product,
        supplier,
        days,
        runOutDate: days === null ? null : toDateKey(addDays(today, Math.floor(days))),
        // If stock runs out before a delivery could arrive, ordering is urgent.
        urgent: days !== null && days <= supplier.leadTimeDays,
      };
    },

    draftPurchaseOrder() {
      inventory.markDraftedByAssistant();
      const orders = inventory.draftOrders.map((order) => ({
        ...order,
        supplier: inventory.supplierById(order.supplierId),
      }));
      return {
        orders,
        total: orders.reduce((sum, order) => sum + order.total, 0),
        alreadyOnOrder: inventory.onOrderIds.size,
      };
    },

    topSellers(period) {
      const days = PERIOD_DAYS[period] ?? PERIOD_DAYS.week;
      return { period, days, sellers: inventory.topSellers(days, 5) };
    },

    /** Pass one of: { supplierId }, { productId }, { speed: 'slowest' | 'fastest' }, or nothing for all. */
    supplierInfo({ supplierId, productId, speed } = {}) {
      const byLeadTime = [...inventory.suppliers].sort((a, b) => b.leadTimeDays - a.leadTimeDays);
      const withProducts = (supplier) => ({
        ...supplier,
        products: inventory.products.filter((item) => item.supplierId === supplier.id),
      });

      if (speed) {
        const ordered = speed === 'fastest' ? [...byLeadTime].reverse() : byLeadTime;
        return { suppliers: [withProducts(ordered[0])], ranking: ordered, speed };
      }
      const id = supplierId ?? (productId ? find(productId).supplierId : null);
      const list = id ? [inventory.supplierById(id)] : byLeadTime;
      return { suppliers: list.map(withProducts), ranking: byLeadTime, speed: null };
    },
  };
}
