// Text helpers for the assistant: normalising, singular words and typo tolerance.

const KHMER_DIGITS = '០១២៣៤៥៦៧៨៩';

export const hasKhmer = (value) => /[ក-៿]/.test(value);

export function normalize(value) {
  return String(value)
    .toLowerCase()
    .replace(/[០-៩]/g, (digit) => String(KHMER_DIGITS.indexOf(digit)))
    .replace(/['’]/g, '')
    .replace(/(\d),(?=\d{3}\b)/g, '$1')
    .replace(/[^\p{L}\p{M}\p{N}.\-\s]/gu, ' ')
    .replace(/(?<!\d)\.|\.(?!\d)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function singular(word) {
  if (word === 'loaves') return 'loaf';
  if (word.length > 4 && word.endsWith('ies')) return `${word.slice(0, -3)}y`;
  if (/(ches|shes|xes|oes)$/.test(word)) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
  return word;
}

/** Edit distance where swapping two neighbouring letters ("mlik") counts as one typo. */
export function editDistance(a, b) {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j += 1) rows[0][j] = j;

  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
      }
    }
  }
  return rows[a.length][b.length];
}

const isSwappedPair = (a, b) => a.length === b.length && [...a].sort().join() === [...b].sort().join();

/**
 * Typo tolerance grows with word length. Four-letter words only allow swapped letters
 * ("mlik"), because one changed letter often makes a different word ("joke" / "coke").
 */
export function isCloseWord(typed, known) {
  if (typed === known) return true;
  if (typed.length < 4) return false;
  const distance = editDistance(typed, known);
  if (typed.length === 4) return distance === 1 && isSwappedPair(typed, known);
  return distance <= (typed.length >= 8 ? 2 : 1);
}
