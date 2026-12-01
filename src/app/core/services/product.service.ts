import { Injectable, inject } from '@angular/core';
import { collection, getDocs } from 'firebase/firestore';
import { CatalogKind, CatalogSection, Product } from '../models/product';
import { FirebaseService } from './firebase.service';

const FALLBACK: Record<string, Product[]> = {
  coffee: [
    { id: 'c1', name: 'Creamy Latte', description: 'Smooth espresso with steamed milk.', image: '/assets/cart/creamy-latte.png', prix: 8 },
    { id: 'c2', name: 'Cappuccino Latte', description: 'Bold coffee with a creamy foam.', image: '/assets/cart/cappuccino-latte.png', prix: 10 },
    { id: 'c3', name: 'Espresso Delight', description: 'A rich double shot of espresso.', image: '/assets/cart/Espresso Delight.png', prix: 9 },
    { id: 'c4', name: 'Mocha Bliss', description: 'Chocolate mocha topped with cream.', image: '/assets/cart/Mocha Bliss.png', prix: 15 },
  ],
  freshy: [
    { id: 'f1', name: 'Fresh Lemonade', description: 'Cold, citrusy and refreshing.', image: '/assets/images/freshdrink.png', prix: 7 },
    { id: 'f2', name: 'Iced Cola', description: 'Classic iced drink on the go.', image: '/assets/images/image 6.png', prix: 6 },
  ],
  smoothie: [
    { id: 's1', name: 'Berry Smoothie', description: 'Blended berries with yogurt.', image: '/assets/images/drink1.png', prix: 11 },
    { id: 's2', name: 'Mango Smoothie', description: 'Tropical mango, cold and creamy.', image: '/assets/images/image 7.png', prix: 11 },
  ],
  muffins: [
    { id: 'm1', name: 'Chocolate Muffin', description: 'Soft muffin with cocoa crumbs.', image: '/assets/images/cake.png', prix: 5 },
    { id: 'm2', name: 'Vanilla Muffin', description: 'Light vanilla bakery classic.', image: '/assets/images/Biscuits (1).png', prix: 4.5 },
  ],
  sheesecake: [
    { id: 'ch1', name: 'Cheesecake Slice', description: 'Creamy baked cheesecake.', image: '/assets/images/cake.png', prix: 9 },
  ],
  donuts: [
    { id: 'd1', name: 'Glazed Donuts', description: 'Soft, sweet donuts.', image: '/assets/images/3donuts.png', prix: 6 },
    { id: 'd2', name: 'Chocolate Donuts', description: 'Cocoa glaze and sprinkles.', image: '/assets/images/donuts.png', prix: 6.5 },
  ],
  iceCream: [
    { id: 'i1', name: 'Vanilla Ice Cream', description: 'Classic creamy vanilla.', image: '/assets/images/vanille.png', prix: 7 },
    { id: 'i2', name: 'Chocolate Ice Cream', description: 'Rich chocolate scoops.', image: '/assets/images/icecream.png', prix: 7.5 },
  ],
};

export const CATALOG_SECTIONS: Record<Exclude<CatalogKind, 'box'>, CatalogSection[]> = {
  drinks: [
    { id: 'freshy', label: 'Freshy', collection: 'freshy' },
    { id: 'coffee', label: 'Coffee', collection: 'coffee' },
    { id: 'smoothie', label: 'Smoothie', collection: 'smoothie' },
  ],
  bakeries: [
    { id: 'muffins', label: 'Muffins', collection: 'muffins' },
    { id: 'sheesecake', label: 'Cheesecake', collection: 'sheesecake' },
    { id: 'donuts', label: 'Donuts', collection: 'donuts' },
  ],
  'ice-cream': [{ id: 'iceCream', label: 'Ice Cream', collection: 'iceCream' }],
};

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly firebase = inject(FirebaseService);

  localProducts(collectionName: string): Product[] {
    return FALLBACK[collectionName] ?? [];
  }

  async listByCollection(collectionName: string): Promise<Product[]> {
    const local = FALLBACK[collectionName] ?? [];
    try {
      const timeout = new Promise<null>((resolve) => setTimeout(() => resolve(null), 2000));
      const snapshot = await Promise.race([
        getDocs(collection(this.firebase.db, collectionName)),
        timeout,
      ]);
      if (!snapshot || snapshot.empty) {
        return local;
      }
      return snapshot.docs.map((entry) => {
        const data = entry.data() as Record<string, unknown>;
        return {
          id: entry.id,
          name: String(data['name'] ?? 'BeanGo item'),
          description: String(data['description'] ?? ''),
          image: String(data['image'] ?? '/assets/images/logo.png'),
          prix: Number(data['prix'] ?? data['price'] ?? 0),
          category: collectionName,
        };
      });
    } catch (error) {
      console.warn(`Using local products for ${collectionName}`, error);
      return local;
    }
  }
}
