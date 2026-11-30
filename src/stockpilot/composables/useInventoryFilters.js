import { computed, reactive } from 'vue';
import { getStatus } from '../utils/stock.js';

const STATUS_ORDER = { out: 0, low: 1, ok: 2 };
const emptyFilters = () => ({ search: '', category: '', status: '', supplierId: '' });

export function useInventoryFilters(inventory, t) {
  const filters = reactive(emptyFilters());
  const sort = reactive({ key: 'name', direction: 'asc' });

  // What each column sorts by (the text the user sees, not internal ids).
  const sortValue = {
    category: (p) => t(`category.${p.category}`),
    supplier: (p) => inventory.supplierById(p.supplierId).name,
    status: (p) => STATUS_ORDER[getStatus(p)],
  };

  const rows = computed(() => {
    const query = filters.search.trim().toLowerCase();
    const read = sortValue[sort.key] ?? ((p) => p[sort.key]);
    const direction = sort.direction === 'asc' ? 1 : -1;

    return inventory.products
      .filter(
        (p) =>
          (!query || p.name.toLowerCase().includes(query) || p.sku.toLowerCase().includes(query)) &&
          (!filters.category || p.category === filters.category) &&
          (!filters.status || getStatus(p) === filters.status) &&
          (!filters.supplierId || p.supplierId === filters.supplierId),
      )
      .sort((a, b) => {
        const [x, y] = [read(a), read(b)];
        const compared = typeof x === 'number' ? x - y : String(x).localeCompare(String(y));
        return compared * direction || a.name.localeCompare(b.name);
      });
  });

  function sortBy(key) {
    sort.direction = sort.key === key && sort.direction === 'asc' ? 'desc' : 'asc';
    sort.key = key;
  }

  const clear = () => Object.assign(filters, emptyFilters());

  return { filters, sort, rows, sortBy, clear };
}
