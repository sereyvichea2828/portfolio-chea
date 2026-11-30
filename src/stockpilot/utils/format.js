import { fromDateKey } from './date.js';

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });
const shortDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });
// Written out because some browsers have no Khmer date data and fall back to English.
const KHMER_MONTHS = ['មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ'];

export const formatMoney = (value) => money.format(value);
export const formatNumber = (value) => number.format(value);

/** "1 Dec", or "1 ធ្នូ" in Khmer. */
export function formatDate(dateKey, locale = 'en') {
  const date = fromDateKey(dateKey);
  return locale === 'km' ? `${date.getDate()} ${KHMER_MONTHS[date.getMonth()]}` : shortDate.format(date);
}
