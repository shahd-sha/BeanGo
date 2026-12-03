export const CATEGORIES = [
  { slug: 'freshy', label: 'Freshy', kind: 'drinks' as const },
  { slug: 'coffee', label: 'Coffee', kind: 'drinks' as const },
  { slug: 'smoothie', label: 'Smoothie', kind: 'drinks' as const },
  { slug: 'muffins', label: 'Muffins', kind: 'bakeries' as const },
  { slug: 'sheesecake', label: 'Cheesecake', kind: 'bakeries' as const },
  { slug: 'donuts', label: 'Donuts', kind: 'bakeries' as const },
  { slug: 'iceCream', label: 'Ice Cream', kind: 'ice-cream' as const },
];

export const PRODUCTS: Record<string, { name: string; description: string; image: string; prix: number }[]> = {
  coffee: [
    { name: 'Creamy Latte', description: 'Smooth espresso with steamed milk.', image: '/assets/cart/creamy-latte.png', prix: 8 },
    { name: 'Cappuccino Latte', description: 'Bold coffee with a creamy foam.', image: '/assets/cart/cappuccino-latte.png', prix: 10 },
    { name: 'Espresso Delight', description: 'A rich double shot of espresso.', image: '/assets/cart/Espresso Delight.png', prix: 9 },
    { name: 'Mocha Bliss', description: 'Chocolate mocha topped with cream.', image: '/assets/cart/Mocha Bliss.png', prix: 15 },
  ],
  freshy: [
    { name: 'Fresh Lemonade', description: 'Cold, citrusy and refreshing.', image: '/assets/images/freshdrink.png', prix: 7 },
    { name: 'Iced Cola', description: 'Classic iced drink on the go.', image: '/assets/images/image 6.png', prix: 6 },
  ],
  smoothie: [
    { name: 'Berry Smoothie', description: 'Blended berries with yogurt.', image: '/assets/images/drink1.png', prix: 11 },
    { name: 'Mango Smoothie', description: 'Tropical mango, cold and creamy.', image: '/assets/images/image 7.png', prix: 11 },
  ],
  muffins: [
    { name: 'Chocolate Muffin', description: 'Soft muffin with cocoa crumbs.', image: '/assets/images/cake.png', prix: 5 },
    { name: 'Vanilla Muffin', description: 'Light vanilla bakery classic.', image: '/assets/images/Biscuits (1).png', prix: 4.5 },
  ],
  sheesecake: [
    { name: 'Cheesecake Slice', description: 'Creamy baked cheesecake.', image: '/assets/images/cake.png', prix: 9 },
  ],
  donuts: [
    { name: 'Glazed Donuts', description: 'Soft, sweet donuts.', image: '/assets/images/3donuts.png', prix: 6 },
    { name: 'Chocolate Donuts', description: 'Cocoa glaze and sprinkles.', image: '/assets/images/donuts.png', prix: 6.5 },
  ],
  iceCream: [
    { name: 'Vanilla Ice Cream', description: 'Classic creamy vanilla.', image: '/assets/images/vanille.png', prix: 7 },
    { name: 'Chocolate Ice Cream', description: 'Rich chocolate scoops.', image: '/assets/images/icecream.png', prix: 7.5 },
  ],
};

export const DEMO_ORDERS: {
  number: number;
  product: string;
  items: number;
  customer: string;
  description: string;
  fulfillment: 'On Site' | 'Delivery';
}[] = [
  { product: 'Caramel Coffee', number: 3001, items: 1, customer: 'Ines Bouguerra', description: 'Hot, medium size, with whipped cream', fulfillment: 'Delivery' },
  { product: 'Strawberry Smoothie', number: 3002, items: 2, customer: 'Mehdi Gharbi', description: 'Cold, large size, with protein boost', fulfillment: 'On Site' },
  { product: 'Vanilla Ice Cream', number: 3003, items: 3, customer: 'Sana Kacem', description: 'Small cups, with chocolate chips', fulfillment: 'Delivery' },
  { product: 'Chocolate Donuts', number: 3004, items: 4, customer: 'Walid Mbarek', description: 'Glazed, extra sprinkles, standard size', fulfillment: 'On Site' },
  { product: 'Mocha Frappe', number: 3005, items: 1, customer: 'Nour Mejri', description: 'Cold, large, with caramel drizzle', fulfillment: 'Delivery' },
  { product: 'Maple Donuts', number: 3006, items: 2, customer: 'Firas Ayadi', description: 'Standard, with nuts and icing sugar', fulfillment: 'On Site' },
  { product: 'Espresso', number: 3007, items: 1, customer: 'Karim Hammami', description: 'Hot, small, double shot', fulfillment: 'On Site' },
  { product: 'Mango Smoothie', number: 3008, items: 2, customer: 'Rim Frikha', description: 'Cold, large, with chia seeds', fulfillment: 'Delivery' },
  { product: 'Chocolate Ice Cream', number: 3009, items: 3, customer: 'Adem Baccar', description: 'Medium cones, with crushed almonds', fulfillment: 'On Site' },
  { product: 'Cappuccino', number: 3010, items: 1, customer: 'Marwa Sliti', description: 'Hot, medium, with cinnamon sprinkle', fulfillment: 'Delivery' },
  { product: 'Glazed Donuts', number: 3011, items: 4, customer: 'Oussama Jaziri', description: 'Standard size, with chocolate topping', fulfillment: 'On Site' },
  { product: 'Latte', number: 3012, items: 2, customer: 'Saida Ben Amor', description: 'Hot, large, with oat milk', fulfillment: 'Delivery' },
];
