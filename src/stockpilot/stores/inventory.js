import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import { PRODUCTS } from '../data/products.js';
import { SUPPLIERS } from '../data/suppliers.js';
import { createMovementHistory } from '../data/movements.js';
import { addDays, toDateKey } from '../utils/date.js';
import { STATUS, buildPurchaseOrders, getStatus, rankTopSellers, stockValue, dailyTotals } from '../utils/stock.js';

const copyProducts = () => PRODUCTS.map((item) => ({ ...item }));

export const useInventoryStore = defineStore('sp-inventory', () => {
  const products = ref(copyProducts());
  const movements = ref(createMovementHistory());
  const approvedOrders = ref([]);
  /** Set when the assistant drafts orders, so the Reorder page can say so. */
  const draftedByAssistantAt = ref(null);
  /** productId -> change counter. Used to highlight rows that just changed. */
  const changes = ref({});

  const suppliers = SUPPLIERS;
  const productById = computed(() => new Map(products.value.map((item) => [item.id, item])));
  const supplierById = (id) => suppliers.find((supplier) => supplier.id === id);

  const lowStock = computed(() => products.value.filter((item) => getStatus(item) === STATUS.LOW));
  const outOfStock = computed(() => products.value.filter((item) => getStatus(item) === STATUS.OUT));
  const totalUnits = computed(() => products.value.reduce((sum, item) => sum + item.quantity, 0));
  const totalValue = computed(() => stockValue(products.value));
  const movementTotals = computed(() => dailyTotals(movements.value));

  const onOrderIds = computed(
    () => new Set(approvedOrders.value.flatMap((order) => order.lines.map((line) => line.productId))),
  );
  const draftOrders = computed(() => buildPurchaseOrders(products.value, suppliers, onOrderIds.value));

  const topSellers = (days, limit) => rankTopSellers(movements.value, products.value, { days, limit });

  function todayRow(productId) {
    const date = toDateKey(new Date());
    let row = movements.value.find((entry) => entry.productId === productId && entry.date === date);
    if (!row) {
      movements.value.push({ date, productId, in: 0, out: 0, sold: 0 });
      row = movements.value[movements.value.length - 1];
    }
    return row;
  }

  function setQuantityValue(item, quantity) {
    item.quantity = quantity;
    changes.value[item.id] = (changes.value[item.id] ?? 0) + 1;
  }

  /**
   * Adds or removes stock and records it in today's history.
   * reason: 'received' | 'sold' | 'used'
   */
  function adjustStock(productId, delta, reason) {
    const item = productById.value.get(productId);
    if (!item || !Number.isInteger(delta) || delta === 0) return { ok: false, error: 'invalid' };
    if (item.quantity + delta < 0) return { ok: false, error: 'insufficient', available: item.quantity };

    const before = item.quantity;
    const row = todayRow(productId);
    if (delta > 0) {
      row.in += delta;
    } else {
      row.out -= delta;
      if (reason === 'sold' && item.sellable) row.sold -= delta;
    }
    setQuantityValue(item, before + delta);

    return { ok: true, before, after: item.quantity };
  }

  /** Inline table edit: a stock count correction, so it is not recorded as a sale or delivery. */
  function correctQuantity(productId, quantity) {
    const item = productById.value.get(productId);
    if (!item || !Number.isInteger(quantity) || quantity < 0 || quantity === item.quantity) return false;
    setQuantityValue(item, quantity);
    return true;
  }

  function markDraftedByAssistant() {
    draftedByAssistantAt.value = new Date();
  }

  /** Mock approval: nothing is sent anywhere and stock does not change until it is "received". */
  function approveOrder(supplierId) {
    const draft = draftOrders.value.find((order) => order.supplierId === supplierId);
    if (!draft) return null;

    const order = {
      ...draft,
      id: `PO-${String(approvedOrders.value.length + 1).padStart(3, '0')}`,
      expectedDate: toDateKey(addDays(new Date(), supplierById(supplierId).leadTimeDays)),
    };
    approvedOrders.value.push(order);
    return order;
  }

  function reset() {
    products.value = copyProducts();
    movements.value = createMovementHistory();
    approvedOrders.value = [];
    draftedByAssistantAt.value = null;
    changes.value = {};
  }

  return {
    products,
    movements,
    suppliers,
    approvedOrders,
    draftedByAssistantAt,
    changes,
    productById,
    supplierById,
    lowStock,
    outOfStock,
    totalUnits,
    totalValue,
    movementTotals,
    onOrderIds,
    draftOrders,
    topSellers,
    adjustStock,
    correctQuantity,
    markDraftedByAssistant,
    approveOrder,
    reset,
  };
});
