// Turns tool results into the assistant's reply.
// Every reply is { text, items, dataUsed, options } — "dataUsed" shows how it reasoned.
import { formatDate, formatMoney, formatNumber } from '../utils/format.js';
import { daysOfStockLeft, getStatus } from '../utils/stock.js';

export function createResponses(t, locale = () => 'en') {
  const reply = (text, extra = {}) => ({ text, items: [], dataUsed: [], options: [], ...extra });
  const date = (key) => formatDate(key, locale());

  const stockLine = (product) =>
    t('agent.line.stock', { name: product.name, quantity: product.quantity, level: product.reorderLevel });
  const productData = (product) =>
    t('agent.data.product', {
      name: product.name,
      sku: product.sku,
      quantity: product.quantity,
      level: product.reorderLevel,
      usage: formatNumber(product.dailyUsage),
    });
  const productOptions = (products) => products.map((product) => product.name);
  const examples = () => ['low', 'forecast', 'receive', 'sell', 'reorder', 'top'].map((key) => t(`agent.chips.${key}`));

  return {
    stockList(kind, products, otherCount) {
      if (!products.length) {
        return reply(t(`agent.${kind}.none`), { dataUsed: [t(`agent.data.${kind}Rule`)] });
      }
      const other = kind === 'low' && otherCount ? ` ${t('agent.low.alsoOut', { count: otherCount }, otherCount)}` : '';
      return reply(t(`agent.${kind}.found`, { count: products.length }, products.length) + other, {
        items: products.map(stockLine),
        dataUsed: [t(`agent.data.${kind}Rule`), ...products.map(productData)],
      });
    },

    forecast({ product, supplier, days, runOutDate, urgent }) {
      if (product.quantity === 0) {
        return reply(t('agent.forecast.alreadyOut', { name: product.name, supplier: supplier.name, lead: supplier.leadTimeDays }), {
          dataUsed: [productData(product)],
        });
      }
      if (days === null) return reply(t('agent.forecast.noUsage', { name: product.name }), { dataUsed: [productData(product)] });

      const main = t('agent.forecast.result', { name: product.name, days: formatNumber(days), date: date(runOutDate) });
      const advice = t(urgent ? 'agent.forecast.urgent' : 'agent.forecast.fine', {
        supplier: supplier.name,
        lead: supplier.leadTimeDays,
      });
      return reply(`${main} ${advice}`, {
        dataUsed: [
          productData(product),
          t('agent.data.forecastFormula', {
            quantity: product.quantity,
            usage: formatNumber(product.dailyUsage),
            days: formatNumber(days),
          }),
          t('agent.data.leadTime', { supplier: supplier.name, lead: supplier.leadTimeDays }),
        ],
      });
    },

    updated({ product, delta, before, after }, reason) {
      const key = delta > 0 ? 'received' : reason === 'sold' ? 'sold' : 'used';
      let text = t(`agent.update.${key}`, { count: Math.abs(delta), name: product.name, before, after });
      const status = getStatus(product);
      if (status !== 'ok') text += ` ${t(`agent.update.now_${status}`, { level: product.reorderLevel })}`;
      return reply(text, {
        dataUsed: [t('agent.data.change', { name: product.name, before, after }), productData(product)],
      });
    },

    insufficient({ product, available }) {
      return reply(t('agent.update.insufficient', { name: product.name, available }), {
        dataUsed: [productData(product)],
      });
    },

    reorder({ orders, total, alreadyOnOrder }) {
      const skipped = alreadyOnOrder ? ` ${t('agent.reorder.onOrder', { count: alreadyOnOrder }, alreadyOnOrder)}` : '';
      if (!orders.length) return reply(t('agent.reorder.none') + skipped, { dataUsed: [t('agent.data.reorderRule')] });

      const lineCount = orders.reduce((sum, order) => sum + order.lines.length, 0);
      return reply(
        t('agent.reorder.found', { orders: orders.length, items: lineCount, total: formatMoney(total) }) + skipped,
        {
          items: orders.map((order) =>
            t('agent.line.order', {
              supplier: order.supplier.name,
              count: order.lines.length,
              total: formatMoney(order.total),
            }),
          ),
          dataUsed: [
            t('agent.data.reorderRule'),
            ...orders.flatMap((order) =>
              order.lines.map((line) =>
                t('agent.data.orderLine', {
                  name: line.name,
                  quantity: line.quantity,
                  cost: formatMoney(line.unitCost),
                  total: formatMoney(line.total),
                }),
              ),
            ),
          ],
          link: { to: '/stockpilot/reorder', label: t('agent.reorder.open') },
        },
      );
    },

    topSellers({ period, sellers }) {
      const when = t(`agent.period.${period}`);
      if (!sellers.length) return reply(t('agent.top.none', { when }));
      return reply(t('agent.top.found', { when, name: sellers[0].name, units: sellers[0].units }), {
        items: sellers.map((s, i) =>
          t('agent.line.seller', { rank: i + 1, name: s.name, units: s.units, revenue: formatMoney(s.revenue) }),
        ),
        dataUsed: [t('agent.data.salesRule', { when })],
      });
    },

    supplier({ suppliers, ranking, speed }, askedProduct) {
      const contact = (s) => t('agent.line.contact', { person: s.contactPerson, phone: s.phone, email: s.email });

      if (suppliers.length > 1) {
        return reply(t('agent.supplier.all'), {
          items: suppliers.map((s) => t('agent.line.leadTime', { name: s.name, lead: s.leadTimeDays })),
          dataUsed: [t('agent.data.supplierRule')],
        });
      }
      const [s] = suppliers;
      const key = speed ?? (askedProduct ? 'forProduct' : 'info');
      return reply(
        t(`agent.supplier.${key}`, { name: s.name, lead: s.leadTimeDays, product: askedProduct?.name }, s.leadTimeDays),
        {
          items: [contact(s), t('agent.line.supplies', { products: s.products.map((p) => p.name).join(', ') })],
          dataUsed: speed
            ? ranking.map((r) => t('agent.line.leadTime', { name: r.name, lead: r.leadTimeDays }))
            : [t('agent.line.leadTime', { name: s.name, lead: s.leadTimeDays })],
        },
      );
    },

    product(product, supplier, soldThisWeek) {
      const days = daysOfStockLeft(product);
      const items = [
        t('agent.line.price', { cost: formatMoney(product.unitCost), price: product.sellable ? formatMoney(product.price) : '—' }),
        t('agent.line.supplier', { name: supplier.name }),
      ];
      if (product.sellable) items.push(t('agent.line.soldWeek', { units: soldThisWeek }));
      if (days !== null) items.push(t('agent.line.daysLeft', { days: formatNumber(days) }));

      return reply(
        t(`agent.search.${getStatus(product)}`, {
          name: product.name,
          quantity: product.quantity,
          level: product.reorderLevel,
        }),
        { items, dataUsed: [productData(product)] },
      );
    },

    /** Clarifying questions. The assistant never guesses a product. */
    askWhich(candidates) {
      return reply(t('agent.clarify.which'), { options: productOptions(candidates) });
    },
    unknownProduct(phrase, suggestions) {
      return reply(t(suggestions.length ? 'agent.clarify.didYouMean' : 'agent.clarify.notFound', { phrase }), {
        options: productOptions(suggestions),
      });
    },
    askProduct: () => reply(t('agent.clarify.product')),
    askQuantity: (product, reason) => reply(t(`agent.clarify.quantity_${reason}`, { name: product.name })),
    badQuantity: (error) => reply(t(`agent.clarify.${error}`)),
    negated: () => reply(t('agent.negated')),
    notYet: () => reply(t('agent.notYet')),
    tooMany: () => reply(t('agent.tooMany')),
    cancelled: () => reply(t('agent.cancelled')),
    help: () => reply(t('agent.help'), { options: examples() }),
    fallback: () => reply(t('agent.fallback'), { options: examples() }),
  };
}
