export const categories = [
  { name: 'Fruits & vegetables', icon: '🥑', color: '#edf7e9', image: 'photo-1540420773420-3366772f4999' },
  { name: 'Dairy & breakfast', icon: '🥛', color: '#eaf3ff', image: 'photo-1628088062854-d1870b4553da' },
  { name: 'Snacks & munchies', icon: '🍿', color: '#fff3de', image: 'photo-1621939514649-280e2aa2f7c9' },
  { name: 'Cold drinks', icon: '🥤', color: '#f0efff', image: 'photo-1544145945-f90425340c7e' },
  { name: 'Bakery & biscuits', icon: '🍞', color: '#fff1e9', image: 'photo-1509440159596-0249088772ff' },
  { name: 'Instant food', icon: '🍜', color: '#ffefef', image: 'photo-1569718212165-3a8278d5f624' },
  { name: 'Tea, coffee & health', icon: '☕', color: '#f4eee8', image: 'photo-1442512595331-e89e73853f31' },
  { name: 'Personal care', icon: '🧴', color: '#e9f5f2', image: 'photo-1608248543803-ba4f8c70ae0b' },
  { name: 'Home & cleaning', icon: '🧹', color: '#f5f0ff', image: 'photo-1585421514284-efb74c2b69ba' },
  { name: 'Baby care', icon: '🍼', color: '#fff2f7', image: 'photo-1515488042361-ee00e0ddd4e4' }
];

const image = (id, w = 640) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
const product = (id, name, category, weight, price, oldPrice, rating, desc, badge = '') => ({
  id, name, category, weight, price, oldPrice, rating, desc, badge, stock: 30,
  image: image(id)
});

export const products = [
  product('photo-1542838132-92c53300491e', 'Farm fresh spinach', 'Fruits & vegetables', '1 bunch', 29, 35, 4.7, 'Tender, hand-picked spinach leaves packed with goodness.', 'FRESH'),
  product('photo-1560806887-1e4cd0b6cbd6', 'Royal Gala apples', 'Fruits & vegetables', '4 pieces', 119, 149, 4.8, 'Crisp, naturally sweet apples selected for the perfect crunch.', '20% OFF'),
  product('photo-1550583724-b2692b85b150', 'Full cream milk', 'Dairy & breakfast', '500 ml', 33, 36, 4.9, 'Rich, farm-fresh milk. Pasteurised and delivered chilled.'),
  product('photo-1578985545062-69928b1d9587', 'Chocolate truffle cake', 'Bakery & biscuits', 'Half kg', 399, 499, 4.6, 'Moist chocolate layers, smooth ganache, made for celebrations.', 'BESTSELLER'),
  product('photo-1587049352851-8d4e89133924', 'Organic wildflower honey', 'Tea, coffee & health', '250 g', 189, 249, 4.8, 'Unprocessed, golden wildflower honey from sustainable farms.'),
  product('photo-1621939514649-280e2aa2f7c9', 'Classic salted chips', 'Snacks & munchies', '52 g', 20, 20, 4.5, 'Light, crispy potato chips with a pinch of sea salt.'),
  product('photo-1628088062854-d1870b4553da', 'Greek yoghurt', 'Dairy & breakfast', '400 g', 99, 120, 4.7, 'Creamy, protein-rich yoghurt cultured the traditional way.'),
  product('photo-1544145945-f90425340c7e', 'Sparkling lime soda', 'Cold drinks', '300 ml', 45, 55, 4.4, 'A bright, fizzy citrus refreshment for any time of day.'),
  product('photo-1509440159596-0249088772ff', 'Sourdough country loaf', 'Bakery & biscuits', '400 g', 149, 170, 4.8, 'Slow-fermented artisan loaf with a crackly golden crust.'),
  product('photo-1569718212165-3a8278d5f624', 'Korean ramen noodles', 'Instant food', '120 g', 79, 99, 4.6, 'Chewy noodles with a rich, spicy and savoury broth.'),
  product('photo-1442512595331-e89e73853f31', 'Single origin coffee', 'Tea, coffee & health', '200 g', 299, 349, 4.9, 'Small-batch roasted arabica with notes of cocoa and citrus.'),
  product('photo-1580913428735-bd3c269d6a82', 'Daily care shampoo', 'Personal care', '340 ml', 219, 260, 4.5, 'Gentle daily-cleanse shampoo with botanical extracts.'),
  product('photo-1542838132-92c53300491e', 'Vine tomatoes', 'Fruits & vegetables', '500 g', 39, 49, 4.6, 'Juicy, sun-ripened tomatoes, perfect for salads and curries.'),
  product('photo-1550583724-b2692b85b150', 'Salted butter', 'Dairy & breakfast', '100 g', 58, 65, 4.7, 'Smooth and creamy table butter made from fresh cream.'),
  product('photo-1585421514284-efb74c2b69ba', 'Plant-based dish soap', 'Home & cleaning', '500 ml', 129, 159, 4.5, 'Powerful on grease, gentle on hands, made with plant-based ingredients.'),
  product('photo-1515488042361-ee00e0ddd4e4', 'Baby soft wipes', 'Baby care', '72 wipes', 149, 179, 4.8, 'Fragrance-free, soft cotton wipes for delicate skin.')
].map((item, index) => ({ ...item, id: String(index + 1), featured: index < 8 }));

export const heroImage = image('photo-1542838132-92c53300491e', 1600);
