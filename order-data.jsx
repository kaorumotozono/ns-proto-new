// 発注画面 — データ

const PRODUCT_IMG = 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=200&h=200&fit=crop';

const SHOKKEN_PRODUCTS = [
  {
    id: 'karaage',
    name: '食研から揚げ 1kg（冷凍）',
    img: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=200&h=200&fit=crop',
    bigImg: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=800&h=600&fit=crop',
    unitPrice: 1190,
    unitPriceTax: 1285,
    casePrice: 1080,
    casePriceTax: 1166,
    caseMin: 6,
    pack: '1袋（約22個）',
    storage: '冷凍',
    tags: ['冷凍', '食材', 'ケース割引あり'],
    needQty: 8,
    stockQty: 3,
    usedIn: ['5/16(土) 昼食 鶏唐揚げ定食', '5/19(火) 夕食 唐揚げ弁当', '5/22(金) 昼食 唐揚げ丼'],
  },
  {
    id: 'chicken-rice',
    name: 'チキンライスの素 600g',
    img: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=200&h=200&fit=crop',
    bigImg: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&h=600&fit=crop',
    unitPrice: 1000,
    unitPriceTax: 1080,
    pack: '1ケ',
    storage: '常温',
    tags: ['調味料', '常温'],
    needQty: 4,
    stockQty: 4,
    usedIn: ['5/18(月) 昼食 オムライス'],
  },
  {
    id: 'scramble',
    name: 'スクランブルエッグ 1kg（冷凍）',
    img: 'https://images.unsplash.com/photo-1607330289024-1535c6b4e1c1?w=200&h=200&fit=crop',
    bigImg: 'https://images.unsplash.com/photo-1607330289024-1535c6b4e1c1?w=800&h=600&fit=crop',
    unitPrice: 1500,
    unitPriceTax: 1620,
    casePrice: 1380,
    casePriceTax: 1490,
    caseMin: 6,
    pack: '1袋',
    storage: '冷凍',
    tags: ['冷凍', '食材', 'ケース割引あり'],
    needQty: 5,
    stockQty: 2,
    usedIn: ['5/16(土) 朝食 スクランブルエッグ', '5/20(水) 朝食 オムレツ'],
  },
];

const OTHER_GROUPS = [
  {
    id: 'veg',
    label: '野菜・大豆製品',
    icon: 'leaf',
    color: 'var(--surface-success)',
    bg: 'var(--bg-success)',
    items: [
      { name: 'キャベツ', need: '12玉', stock: '8玉', short: '4玉', price: 198, sub: 792, alert: true },
      { name: '玉ねぎ', need: '3kg', stock: '5kg', short: 0, price: 380, sub: 380, alert: false },
      { name: 'にんじん', need: '2kg', stock: '1.5kg', short: '0.5kg', price: 240, sub: 240, alert: true },
      { name: '木綿豆腐', need: '20丁', stock: '6丁', short: '14丁', price: 98, sub: 1372, alert: true },
    ],
  },
  {
    id: 'fish',
    label: '魚売場',
    icon: 'fish',
    color: 'var(--surface-info)',
    bg: 'var(--bg-info)',
    items: [
      { name: '鯖（半身）', need: '24切', stock: '0切', short: '24切', price: 280, sub: 6720, alert: true },
      { name: '鮭（切身）', need: '30切', stock: '12切', short: '18切', price: 220, sub: 3960, alert: true },
    ],
  },
  {
    id: 'meat',
    label: '肉売場',
    icon: 'beef',
    color: 'var(--surface-emphasis)',
    bg: 'var(--bg-emphasis)',
    items: [
      { name: '豚バラ薄切り', need: '4kg', stock: '4kg', short: 0, price: 980, sub: 3920, alert: false },
      { name: '鶏もも肉', need: '6kg', stock: '2kg', short: '4kg', price: 680, sub: 2720, alert: true },
    ],
  },
  {
    id: 'dry',
    label: '乾物・調味料',
    icon: 'package-2',
    color: 'var(--surface-caution)',
    bg: 'var(--bg-caution)',
    items: [
      { name: 'ひじき（乾燥）', need: '500g', stock: '300g', short: '200g', price: 480, sub: 480, alert: true },
      { name: '濃口醤油 1.8L', need: '2本', stock: '3本', short: 0, price: 580, sub: 0, alert: false },
      { name: '味噌 1kg', need: '3個', stock: '1個', short: '2個', price: 420, sub: 840, alert: true },
    ],
  },
];

Object.assign(window, { SHOKKEN_PRODUCTS, OTHER_GROUPS });
