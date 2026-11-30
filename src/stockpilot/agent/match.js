// Fuzzy product and supplier matching.
// The rule that matters: if it is not clear which product is meant, ask — never guess.
import { hasKhmer, isCloseWord, normalize, singular } from './text.js';

const SIZE = /^\d+(\.\d+)?(kg|g|ml|l|oz)$/;

export const toWords = (value) =>
  normalize(value)
    .split(' ')
    .filter((word) => word && !SIZE.test(word))
    .map(singular);

/** "Eggs (tray of 30)" -> ["egg"]; "Milk 1L" -> ["milk"] */
const coreWords = (name) => toWords(name.replace(/\(.*?\)/g, ' ').replace(/\d+\s*bags/i, ' '));

function candidateNames(product) {
  return [coreWords(product.name), toWords(product.name), ...product.aliases.filter((a) => !hasKhmer(a)).map(toWords)];
}

const sameWords = (a, b, same) => a.length === b.length && a.every((word) => b.some((other) => same(word, other)));
const containsWords = (name, query, same) => query.every((word) => name.some((other) => same(word, other)));

function matchKhmer(text, products) {
  const compact = text.replace(/\s/g, '');
  let best = { length: 0, products: [] };

  for (const product of products) {
    for (const alias of product.aliases.filter(hasKhmer)) {
      if (!compact.includes(alias)) continue;
      if (alias.length > best.length) best = { length: alias.length, products: [product] };
      else if (alias.length === best.length && !best.products.includes(product)) best.products.push(product);
    }
  }
  return best.products;
}

function toResult(found) {
  if (found.length === 1) return { status: 'found', product: found[0], candidates: found };
  return { status: 'ambiguous', product: null, candidates: found.slice(0, 5) };
}

/**
 * @returns {{status: 'found'|'ambiguous'|'unknown'|'empty', product: object|null, candidates: object[]}}
 * For 'unknown', candidates are "did you mean" suggestions only.
 */
export function matchProducts(phrase, products) {
  if (hasKhmer(phrase)) {
    const found = matchKhmer(phrase, products);
    if (found.length) return toResult(found);
  }

  const sku = products.find((product) => normalize(product.sku) === normalize(phrase));
  if (sku) return toResult([sku]);

  const query = toWords(phrase).filter((word) => !hasKhmer(word));
  if (!query.length) return { status: 'empty', product: null, candidates: [] };

  // Strictest first: exact name, name containing every word, then the same again allowing typos.
  const exact = (a, b) => a === b;
  for (const same of [exact, isCloseWord]) {
    for (const fits of [sameWords, containsWords]) {
      const found = products.filter((product) =>
        candidateNames(product).some((name) =>
          fits === sameWords ? sameWords(query, name, same) : containsWords(name, query, same),
        ),
      );
      if (found.length) return toResult(found);
    }
  }

  const suggestions = products
    .map((product) => ({
      product,
      score: Math.max(
        ...candidateNames(product).map((name) => query.filter((word) => name.some((n) => isCloseWord(word, n))).length),
      ),
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((entry) => entry.product);

  return { status: 'unknown', product: null, candidates: suggestions };
}

const GENERIC_SUPPLIER_WORDS = new Set(['supplie', 'supply', 'supplier', 'co', 'wholesale', 'fresh', 'bakery', 'dairy', 'bean']);

export function matchSupplier(text, suppliers) {
  const words = toWords(text);
  return (
    suppliers.find((supplier) => {
      const distinctive = toWords(supplier.name).filter((word) => !GENERIC_SUPPLIER_WORDS.has(word));
      // "city" or "mart" alone is enough to identify "City Mart Wholesale".
      // Typos are only forgiven in long words, so "whats" is not read as "wheat".
      return distinctive.some(
        (word) =>
          word.length > 3 && words.some((typed) => (word.length >= 6 ? isCloseWord(typed, word) : typed === word)),
      );
    }) ?? null
  );
}
