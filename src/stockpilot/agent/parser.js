// Intent parser: plain keyword / regex rules (English plus the Khmer phrases used by the UI).
// It only reads text. It never changes data.
import { hasKhmer, normalize } from './text.js';
import { matchSupplier, toWords } from './match.js';

export const MAX_QUANTITY = 10000;

const NUMBER_WORDS = {
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, twenty: 20, thirty: 30, forty: 40, fifty: 50, hundred: 100,
};

// Words that are never part of a product name. Whatever is left is the product phrase.
const FILLER = new Set(
  `i we our us my you the a an of to in on for from is are was were be been do does did how many much what whats
  which who when will until till before after run runs running ran out left days day long stock stocks have has had
  weve ive there any some more please can could would show me find search look up check level levels price cost about
  and or with just today yesterday tonight week month this last now new received receive receiving got get add added
  adding restock restocked delivered delivery arrived arrive came bought purchased sell sells selling sold sale use
  used using remove removed waste wasted threw throw thrown away damaged broke broken spoiled expired lost customer
  customers item items product products unit units piece pieces pcs pack packs packet packets bottle bottles box boxes
  tray trays supplier suppliers supplies supply quantity qty current currently remaining it them that those forecast
  reorder need needs tell give again also still enough into stockout dozen half last going soon info information
  details status inventory total count dont not never cancel no yes ok okay thanks stockpilot low min minimum
  below anything something everything all list whos wheres hows`
    .split(/\s+/)
    .concat(Object.keys(NUMBER_WORDS)),
);

const RULES = {
  negation:
    /\b(not|never|dont|didnt|doesnt|havent|hasnt|hadnt|wont|cant|cannot|couldnt|shouldnt|wasnt|werent|isnt|arent|cancel|undo)\b|កុំ|មិនបាន|មិនទាន់|មិនលក់|អត់បាន/,
  // Plans and "what if" sentences describe something that has not happened.
  notYet:
    /\b(will|ill|well be|might|may|maybe|if|should|would|could|tomorrow|next (week|month)|expect|expecting|going to|gonna|plan|planning|about to|want to|need to|later|soon)\b|ស្អែក|សប្តាហ៍ក្រោយ|ខែក្រោយ|ប្រហែល|បើ|នឹង/,
  help: /^(hi|hello|hey|help|good (morning|afternoon|evening))\b|what can you do|^(សួស្តី|ជួយ)/,
  reorderLevel: /reorder (level|point)/,
  reorder:
    /\bre ?-?order|purchase orders?|\bdraft\b.*\b(order|po)s?\b|\border (more|everything|supplies|stock|all|the low)|\b(make|create|prepare) (an? )?orders?\b|\brestock (everything|all|low)|បញ្ជាទិញ|កម្ម៉ង់/,
  supplier: /supplier|vendor|who supplies|who (do|did) we (buy|get|order)|lead ?time|អ្នកផ្គត់ផ្គង់/,
  slowest: /slow|longest|យឺត/,
  fastest: /fast|quick|shortest|លឿន|រហ័ស/,
  forecast:
    /how (many days|long)|days? (left|until|till|before|of stock)|\b(when|will)\b.*\b(run|ran|running) (out|low)|forecast|stock ?-?out date|\b(it|stock) last\b|ប៉ុន្មានថ្ងៃ|ពេលណា.*អស់/,
  outOfStock:
    /out[ -]of[ -]stock|sold[ -]out|\b(run|ran) out\b|zero stock|nothing left|អស់ស្តុក|អស់ហើយ/,
  lowStock:
    /running (low|out)|low[ -]stock|low on|\b(are|is|whats|items?|anything) low\b|\blow items?\b|below (the )?(min|minimum|reorder)|needs? (restock|reorder)|need to (buy|restock)|ជិតអស់|ស្តុកទាប/,
  topSellers:
    /(top|best)[ -]?sell|\bsold (the )?(best|most)|sells? (the )?(best|most)|selling (the )?(best|most)|(best|most) sold|most popular|popular (items?|products?)|top (products|items)|លក់ដាច់/,
  received: /\b(received?|got|add(ed)?|restock(ed)?|delivered|delivery|arrived|bought|purchased|came in)\b|ទទួល|បន្ថែម/,
  sold: /\b(sell|sold|sale)\b|លក់/,
  used: /\b(use|used|remove|removed|waste|wasted|threw|throw|damaged|broke|broken|spoiled|expired|lost)\b|ប្រើ|ខូច/,
  question: /^(how|what|whats|which|did|when|who|why|is|are|was|have|has|does|do (we|i|you))\b|ប៉ុន្មាន|ទេ$/,
  search:
    /\b(show|find|search|look up|check|how (many|much)|do we have|stock (of|for|level)|price|cost|reorder (level|point)|what about|is there|is|do|did|have)\b|មាន|ស្វែងរក|បង្ហាញ|ប៉ុន្មាន|តម្លៃ/,
};

function periodFrom(text) {
  if (/today|ថ្ងៃនេះ/.test(text)) return 'today';
  if (/month|30 days|ខែ/.test(text)) return 'month';
  return 'week';
}

// "5 bags of rice" means 5 rice, not the product "Paper Bags".
const CONTAINERS = /\b(bags?|sacks?|cartons?|jars?|tins?|packs?|packets?|box|boxes|bottles?|cans?|trays?|pieces?|slices?) of\b/g;

/** Removes sizes and full product names, so "Milk 1L" never reads as the quantity 1. */
function stripNames(text, products) {
  let result = ` ${text} `;
  for (const product of [...products].sort((a, b) => b.name.length - a.name.length)) {
    const plain = toWords(product.name).filter((word) => !/\d/.test(word));
    // Whole words only: the product "Croissant" must not split the word "croissants".
    result = result.split(` ${normalize(product.name)} `).join(` ${plain.join(' ')} `);
  }
  return result
    .replace(/\b(pack|tray) of \d+\b/g, '$1')
    .replace(CONTAINERS, ' ')
    .replace(/\b\d+(\.\d+)?\s?(kg|g|ml|l|oz)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function readQuantities(text) {
  const found = [];
  let rest = text
    .replace(/\bhalf a dozen\b/g, ' 6 ')
    .replace(/\b(\d+) dozen\b/g, (_, count) => ` ${Number(count) * 12} `)
    .replace(/\b(a|one) dozen\b/g, ' 12 ')
    // "last 7 days" is a time range, not a quantity.
    .replace(/\b\d+ days?\b/g, ' ');

  for (const [word, value] of Object.entries(NUMBER_WORDS)) {
    rest = rest.replace(new RegExp(`\\b${word}\\b`, 'g'), ` ${value} `);
  }
  // Khmer is written without spaces, so numbers may touch letters there.
  const pattern = hasKhmer(rest) ? /-?\d+(\.\d+)?/g : /(?<![\p{L}\d])-?\d+(\.\d+)?(?![\p{L}\d])/gu;
  for (const match of rest.match(pattern) ?? []) found.push(Math.abs(Number(match)));
  return found;
}

function productPhrase(text) {
  if (hasKhmer(text)) return text;
  return text
    .split(' ')
    .filter((word) => word && !FILLER.has(word) && !/^-?\d+(\.\d+)?$/.test(word))
    .join(' ');
}

/**
 * @returns {{intent: string, phrase: string, quantity: number|null, quantityError: string|null,
 *   reason: string|null, period: string, speed: string|null, supplierId: string|null}}
 */
export function parseMessage(input, { products, suppliers }) {
  const text = normalize(input);
  const base = {
    intent: 'unknown',
    text,
    phrase: '',
    quantity: null,
    quantityError: null,
    reason: null,
    period: periodFrom(text),
    speed: null,
    supplierId: null,
  };
  const is = (rule) => RULES[rule].test(text);
  const result = (intent, extra = {}) => ({ ...base, intent, ...extra });

  if (!text) return result('unknown');

  // The message is exactly a product name or SKU (for example, a clarification button).
  const named = products.find((p) => normalize(p.name) === text || normalize(p.sku) === text);
  if (named) return result('productName', { phrase: named.sku });

  const stripped = stripNames(text, products);
  const phrase = productPhrase(stripped);
  const quantities = readQuantities(stripped);
  const reason = is('received') ? 'received' : is('sold') ? 'sold' : is('used') ? 'used' : null;
  const asksQuestion = RULES.question.test(text) || /[?？]\s*$/.test(String(input)) && !/^(can|could|would) you|^please/.test(text);

  // "Don't sell 5" must never sell. Questions such as "what is not in stock?" are left alone.
  if (is('negation') && (reason || is('reorder'))) return result('negated');
  if (is('help')) return result('help');
  if (is('reorder') && !is('reorderLevel')) return result('reorder');

  const supplier = matchSupplier(text, suppliers);
  if (is('supplier') || (supplier && !reason)) {
    const speed = is('slowest') ? 'slowest' : is('fastest') ? 'fastest' : null;
    // "Who supplies milk?" names a product; "which supplier is slowest?" does not.
    const productPart = speed || supplier ? '' : phrase.replace(/\b(lead|time|times|contact|list|all)\b/g, '').trim();
    return result('supplier', { speed, supplierId: supplier?.id ?? null, phrase: productPart });
  }

  if (is('forecast')) return result('forecast', { phrase });
  if (is('topSellers')) return result('topSellers');

  // "Is milk out of stock?" is about one product; without a product name it is about the whole list.
  const wholeList = !phrase || hasKhmer(text) || /^(show|list|whats?|which|any)\b/.test(text);
  if (is('outOfStock') && wholeList) return result('outOfStock');
  if (is('lowStock') && wholeList) return result('lowStock');
  // "We sold out of milk" reports a state; it does not say how many to remove.
  if (is('outOfStock') && !quantities.length) return result('search', { phrase });

  if (reason && !asksQuestion) {
    // A polite request ("could you add 5 milk") is still a request to do it now.
    if (RULES.notYet.test(text.replace(/^((can|could|would|will) you )?(please )?/, ''))) return result('notYet');
    if (quantities.length > 1) return result('tooMany');
    const quantity = quantities[0] ?? null;
    let quantityError = null;
    if (quantity !== null && (!Number.isInteger(quantity) || quantity === 0)) quantityError = 'whole';
    else if (quantity > MAX_QUANTITY) quantityError = 'tooLarge';
    return result('update', { phrase, reason, quantity, quantityError });
  }

  // Only a number: probably the answer to "how many?".
  if (/^\d+$/.test(text)) return result('number', { quantity: Number(text) });

  if (RULES.search.test(text) && phrase) return result('search', { phrase });

  return result('unknown', { phrase, quantity: quantities[0] ?? null });
}
