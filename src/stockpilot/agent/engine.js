// The planner: parse the message, call tools one at a time, then compose the reply.
import { parseMessage } from './parser.js';
import { createTools } from './tools.js';
import { formatMoney, formatNumber } from '../utils/format.js';

const signed = (value) => (value > 0 ? `+${value}` : `−${Math.abs(value)}`);

/**
 * @param {string} message
 * @param {object} context
 * @param {object} context.inventory  Pinia inventory store
 * @param {object} context.responses  from createResponses()
 * @param {Function} context.step     async (tool, run, describe) => result; shows a tool-call chip
 * @param {object|null} context.pending  an unanswered clarifying question
 * @returns {Promise<{reply: object, pending: object|null}>}
 */
export async function runAgent(message, { inventory, responses, step, pending = null }) {
  const tools = createTools(inventory);
  let request = parseMessage(message, inventory);
  const done = (reply, next = null) => ({ reply, pending: next });

  // Is this the answer to our own clarifying question?
  if (pending) {
    if (/^(no|cancel|never ?mind|stop|ទេ|បោះបង់)$/.test(request.text)) return done(responses.cancelled());

    const justAProduct = ['productName', 'unknown'].includes(request.intent) && request.phrase;
    if (justAProduct && pending.productId === null) {
      request = { ...pending.request, phrase: request.phrase };
    } else if (request.intent === 'number' && pending.productId !== null) {
      const quantity = request.quantity;
      request = {
        ...pending.request,
        quantity,
        quantityError: quantity === 0 ? 'whole' : quantity > 10000 ? 'tooLarge' : null,
        productId: pending.productId,
      };
    }
  }

  const waitFor = (productId = null) => ({ request, productId });

  /** Finds one product, or returns the clarifying reply to send instead. */
  async function resolveProduct() {
    if (request.productId) return { product: inventory.productById.get(request.productId) };
    if (!request.phrase) return { stop: done(responses.askProduct(), waitFor()) };

    const match = await step(
      'searchProduct',
      () => tools.searchProduct(request.phrase),
      (result) => (result.status === 'found' ? result.product.name : { key: result.status, count: result.candidates.length }),
    );
    if (match.status === 'found') return { product: match.product };
    if (match.status === 'ambiguous') return { stop: done(responses.askWhich(match.candidates), waitFor()) };
    if (match.status === 'empty') return { stop: done(responses.askProduct(), waitFor()) };
    return { stop: done(responses.unknownProduct(request.phrase, match.candidates), waitFor()) };
  }

  async function showProduct(product) {
    const sold = inventory.topSellers(7, inventory.products.length).find((s) => s.productId === product.id);
    return done(responses.product(product, inventory.supplierById(product.supplierId), sold?.units ?? 0));
  }

  switch (request.intent) {
    case 'lowStock': {
      const items = await step('getLowStock', () => tools.getLowStock(), (r) => ({ key: 'items', count: r.length }));
      return done(responses.stockList('low', items, inventory.outOfStock.length));
    }

    case 'outOfStock': {
      const items = await step('getOutOfStock', () => tools.getOutOfStock(), (r) => ({ key: 'items', count: r.length }));
      return done(responses.stockList('out', items));
    }

    case 'forecast': {
      const { product, stop } = await resolveProduct();
      if (stop) return stop;
      const forecast = await step(
        'forecastStockout',
        () => tools.forecastStockout(product.id),
        (r) => (r.days === null ? r.product.name : { key: 'daysLeft', name: r.product.name, days: formatNumber(r.days) }),
      );
      return done(responses.forecast(forecast));
    }

    case 'update': {
      if (request.quantityError) return done(responses.badQuantity(request.quantityError));
      const { product, stop } = await resolveProduct();
      if (stop) return stop;
      if (request.quantity === null) {
        return done(responses.askQuantity(product, request.reason), waitFor(product.id));
      }
      const delta = request.reason === 'received' ? request.quantity : -request.quantity;
      const result = await step(
        'updateStock',
        () => tools.updateStock(product.id, delta, request.reason),
        (r) => (r.ok ? `${r.product.name} ${signed(r.delta)}` : { key: 'refused', name: r.product.name }),
      );
      return done(result.ok ? responses.updated(result, request.reason) : responses.insufficient(result));
    }

    case 'reorder': {
      await step(
        'getLowStock',
        () => [...tools.getLowStock(), ...tools.getOutOfStock()],
        (r) => ({ key: 'belowMinimum', count: r.length }),
      );
      const draft = await step(
        'draftPurchaseOrder',
        () => tools.draftPurchaseOrder(),
        (r) => ({ key: 'orders', count: r.orders.length, total: formatMoney(r.total) }),
      );
      return done(responses.reorder(draft));
    }

    case 'topSellers': {
      const result = await step('topSellers', () => tools.topSellers(request.period), (r) => ({ key: 'lastDays', count: r.days }));
      return done(responses.topSellers(result));
    }

    case 'supplier': {
      let product = null;
      if (request.phrase || request.productId) {
        const resolved = await resolveProduct();
        if (resolved.stop) return resolved.stop;
        product = resolved.product;
      }
      const info = await step(
        'supplierInfo',
        () => tools.supplierInfo({ supplierId: request.supplierId, productId: product?.id, speed: request.speed }),
        (r) => (r.suppliers.length === 1 ? r.suppliers[0].name : { key: 'suppliers', count: r.suppliers.length }),
      );
      return done(responses.supplier(info, product));
    }

    case 'search':
    case 'productName': {
      const { product, stop } = await resolveProduct();
      return stop ?? showProduct(product);
    }

    case 'negated':
      return done(responses.negated());
    case 'notYet':
      return done(responses.notYet());
    case 'tooMany':
      return done(responses.tooMany());
    case 'help':
      return done(responses.help());

    default: {
      // A bare product name such as "croissant" is a search; anything else is not understood.
      const match = request.phrase ? tools.searchProduct(request.phrase) : null;
      if (match && ['found', 'ambiguous'].includes(match.status)) {
        request = { ...request, intent: 'search' };
        const { product, stop } = await resolveProduct();
        return stop ?? showProduct(product);
      }
      return done(responses.fallback(), pending);
    }
  }
}
