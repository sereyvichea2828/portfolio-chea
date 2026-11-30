// FAKE DATA — invented products, quantities and prices (USD).
//
// `sellable: false` marks supplies and ingredients, so they never appear as "top sellers".
// `aliases` are extra names the assistant recognises (English and Khmer).

function product(sku, name, category, quantity, reorderLevel, unitCost, price, supplierId, dailyUsage, extra = {}) {
  return {
    id: sku.toLowerCase(),
    sku,
    name,
    category,
    quantity,
    reorderLevel,
    unitCost,
    price,
    supplierId,
    dailyUsage,
    sellable: true,
    aliases: [],
    ...extra,
  };
}

const supply = { sellable: false };

export const PRODUCTS = Object.freeze([
  // Coffee & tea
  product('CT-001', 'Coffee Beans 1kg', 'coffeeTea', 9, 6, 11.5, 18, 'sup-coffee', 1.5, { aliases: ['coffee bean', 'គ្រាប់កាហ្វេ'] }),
  product('CT-002', 'Ground Coffee 500g', 'coffeeTea', 4, 5, 6.2, 9.5, 'sup-coffee', 0.8),
  product('CT-003', 'Jasmine Tea 100 bags', 'coffeeTea', 14, 5, 3.4, 6, 'sup-coffee', 0.5),
  product('CT-004', 'Green Tea Powder 250g', 'coffeeTea', 7, 3, 7.8, 12, 'sup-coffee', 0.3, { aliases: ['matcha'] }),
  product('CT-005', 'Cocoa Powder 500g', 'coffeeTea', 8, 4, 4.9, 8, 'sup-coffee', 0.4, { aliases: ['cocoa'] }),

  // Dairy
  product('DA-001', 'Milk 1L', 'dairy', 14, 24, 1.15, 1.8, 'sup-dairy', 9, { aliases: ['fresh milk', 'ទឹកដោះគោ', 'ទឹកដោះគោស្រស់'] }),
  product('DA-002', 'Oat Milk 1L', 'dairy', 0, 8, 2.3, 3.5, 'sup-dairy', 2, { aliases: ['ទឹកដោះគោស្រូវ'] }),
  product('DA-003', 'Condensed Milk 390g', 'dairy', 30, 12, 0.85, 1.4, 'sup-dairy', 3, { aliases: ['ទឹកដោះគោខាប់'] }),
  product('DA-004', 'Whipping Cream 1L', 'dairy', 5, 6, 3.9, 5.8, 'sup-dairy', 1.2, { aliases: ['cream'] }),
  product('DA-005', 'Plain Yogurt 500g', 'dairy', 16, 8, 1.4, 2.3, 'sup-dairy', 2),
  product('DA-006', 'Butter 250g', 'dairy', 12, 6, 2.1, 3.2, 'sup-dairy', 0.9),
  product('DA-007', 'Eggs (tray of 30)', 'dairy', 6, 4, 3.6, 5, 'sup-dairy', 1.1, { aliases: ['egg', 'ស៊ុត'] }),

  // Bakery
  product('BK-001', 'Croissant', 'bakery', 18, 12, 0.55, 1.5, 'sup-bakery', 14, { aliases: ['plain croissant', 'butter croissant', 'ក្រ័រសង់'] }),
  product('BK-002', 'Chocolate Muffin', 'bakery', 15, 8, 0.6, 1.6, 'sup-bakery', 7),
  product('BK-003', 'Banana Muffin', 'bakery', 0, 8, 0.55, 1.5, 'sup-bakery', 6),
  product('BK-004', 'Baguette', 'bakery', 22, 10, 0.35, 0.9, 'sup-bakery', 11, { aliases: ['bread', 'នំបុ័ង'] }),
  product('BK-005', 'Cinnamon Roll', 'bakery', 5, 6, 0.7, 1.8, 'sup-bakery', 5),
  product('BK-006', 'Cheesecake Slice', 'bakery', 9, 5, 1.2, 2.8, 'sup-bakery', 4),

  // Drinks
  product('DR-001', 'Drinking Water 500ml', 'drinks', 140, 60, 0.12, 0.35, 'sup-trade', 28, { aliases: ['water', 'ទឹកសុទ្ធ'] }),
  product('DR-002', 'Sparkling Water 330ml', 'drinks', 36, 18, 0.45, 1, 'sup-trade', 4),
  product('DR-003', 'Cola Can 330ml', 'drinks', 72, 36, 0.35, 0.75, 'sup-trade', 15, { aliases: ['coke', 'កូកា'] }),
  product('DR-004', 'Orange Juice 1L', 'drinks', 7, 10, 1.6, 2.6, 'sup-trade', 2.5),
  product('DR-005', 'Coconut Water 330ml', 'drinks', 28, 20, 0.55, 1.2, 'sup-trade', 6),
  product('DR-006', 'Energy Drink 250ml', 'drinks', 48, 24, 0.5, 1, 'sup-trade', 8),

  // Snacks
  product('SN-001', 'Potato Chips 70g', 'snacks', 44, 20, 0.6, 1.2, 'sup-trade', 7, { aliases: ['chips', 'crisps'] }),
  product('SN-002', 'Chocolate Bar 45g', 'snacks', 58, 25, 0.45, 0.95, 'sup-trade', 9),
  product('SN-003', 'Butter Cookies 200g', 'snacks', 19, 10, 1.1, 2.2, 'sup-trade', 2, { aliases: ['cookies'] }),
  product('SN-004', 'Roasted Cashews 150g', 'snacks', 8, 10, 2.4, 4.2, 'sup-trade', 1.6, { aliases: ['cashew nuts'] }),
  product('SN-005', 'Instant Noodles Cup', 'snacks', 66, 30, 0.38, 0.8, 'sup-trade', 11, { aliases: ['noodles', 'មី'] }),

  // Packaging (supplies)
  product('PK-001', 'Coffee Cups 12oz', 'packaging', 60, 150, 0.06, 0, 'sup-pack', 45, { ...supply, aliases: ['hot cups', 'កែវកាហ្វេ'] }),
  product('PK-002', 'Iced Drink Cups 16oz', 'packaging', 320, 150, 0.07, 0, 'sup-pack', 38, { ...supply, aliases: ['cold cups', 'plastic cups'] }),
  product('PK-003', 'Cup Lids', 'packaging', 410, 200, 0.02, 0, 'sup-pack', 70, { ...supply, aliases: ['lids'] }),
  product('PK-004', 'Paper Straws', 'packaging', 0, 200, 0.01, 0, 'sup-pack', 55, { ...supply, aliases: ['straws'] }),
  product('PK-005', 'Paper Bags', 'packaging', 180, 100, 0.05, 0, 'sup-pack', 22, { ...supply, aliases: ['bags'] }),
  product('PK-006', 'Napkins (pack of 100)', 'packaging', 11, 8, 0.7, 0, 'sup-pack', 1.5, { ...supply, aliases: ['napkins', 'tissue'] }),

  // Pantry (ingredients and groceries)
  product('PN-001', 'White Sugar 1kg', 'pantry', 8, 10, 0.95, 1.5, 'sup-trade', 1.8, { aliases: ['sugar', 'ស្ករ', 'ស្ករស'] }),
  product('PN-002', 'Palm Sugar 500g', 'pantry', 13, 5, 1.7, 2.8, 'sup-trade', 0.6),
  product('PN-003', 'Vanilla Syrup 750ml', 'pantry', 6, 3, 4.2, 6.5, 'sup-coffee', 0.4),
  product('PN-004', 'Caramel Syrup 750ml', 'pantry', 0, 3, 4.2, 6.5, 'sup-coffee', 0.3),
  product('PN-005', 'Jasmine Rice 5kg', 'pantry', 15, 6, 4.8, 6.9, 'sup-trade', 1, { aliases: ['rice', 'អង្ករ'] }),
]);
