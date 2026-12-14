// MOCK DATA – NOT from a database. Names/prices are demo values; images are real assets exported from the Figma file.
const img = (n) => `/assets/products/${n}.webp`;
const P = (id, name, category, price, oldPrice, rating, image, badge) => ({
  id, name, category, price, oldPrice, rating, image, badge, stock: true,
  description: 'Fresh, naturally grown produce harvested at peak ripeness. Sorted by hand and delivered cool to keep its taste and nutrients. (Demo copy.)',
});
export const categories = ['Fresh Fruit', 'Fresh Vegetables'];
export const products = [
  P(1, 'Green Apple', 'Fresh Fruit', 14.99, null, 4, img('green-apple')),
  P(2, 'Chinese Cabbage', 'Fresh Vegetables', 12.0, null, 4, img('chinese-cabbage'), 'Sale 50%'),
  P(3, 'Green Lettuce', 'Fresh Vegetables', 9.0, null, 5, img('lettuce')),
  P(4, 'Green Chili', 'Fresh Vegetables', 34.0, null, 4, img('green-chili'), 'Sale 50%'),
  P(5, 'Fresh Tomato', 'Fresh Vegetables', 14.0, 20.99, 4, img('tomato')),
  P(6, 'Fresh Cauliflower', 'Fresh Vegetables', 12.0, null, 4, img('cauliflower')),
  P(7, 'Green Cucumber', 'Fresh Vegetables', 10.0, null, 4, img('cucumber')),
  P(8, 'Red Chili', 'Fresh Vegetables', 9.0, null, 5, img('red-chili')),
  P(9, 'Bok Choy', 'Fresh Vegetables', 8.5, null, 4, img('bok-choy')),
  P(10, 'Sweet Mango', 'Fresh Fruit', 17.0, null, 5, img('mango')),
  P(11, 'Green Pepper', 'Fresh Vegetables', 11.0, null, 4, img('green-pepper')),
  P(12, 'Fresh Potato', 'Fresh Vegetables', 6.0, null, 4, img('potato')),
  P(13, 'Red Pepper', 'Fresh Vegetables', 13.0, null, 4, img('red-pepper')),
  P(14, 'Strawberry', 'Fresh Fruit', 15.0, 19.0, 5, img('strawberry'), 'Sale 20%'),
  P(15, 'Blueberry', 'Fresh Fruit', 18.0, null, 5, img('blueberry')),
  P(16, 'Fresh Spinach', 'Fresh Vegetables', 7.0, null, 4, img('spinach')),
];
export const faqs = [
  ['How do I place an order?', 'Add products to your cart, open the cart and continue to checkout. (Demo copy – replace with Figma FAQ text.)'],
  ['What payment methods are accepted?', 'Cash on delivery, PayPal and card payments are shown in the checkout design.'],
  ['How long does delivery take?', 'Orders are usually delivered within 1–3 working days.'],
  ['Can I return a product?', 'Perishable items can be returned within 24 hours if damaged.'],
];
