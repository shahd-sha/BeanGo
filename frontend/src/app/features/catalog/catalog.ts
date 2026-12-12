import { Component, OnInit, ViewEncapsulation, inject, input, signal } from '@angular/core';
import { CATALOG_SECTIONS, CartItem, CartService, CatalogKind, CatalogSection, Product, ProductService } from '@core';
import { ProductCard } from '@shared';
import { StoreNavbar } from '@layouts';

@Component({
  selector: 'app-catalog',
  imports: [StoreNavbar, ProductCard],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css',
  encapsulation: ViewEncapsulation.None,
})
export class CatalogPage implements OnInit {
  private readonly productsApi = inject(ProductService);
  //
  private readonly cart = inject(CartService);

  readonly kind = input<Exclude<CatalogKind, 'box'>>('drinks');
  readonly embed = input(false);
  //ajoute au panier les produits émis par les cartes
//utilise signal() pour créer des états réactifs pour les sections, la section active, les produits et le chargement. Ces signaux permettent de suivre les changements d'état et de mettre à jour l'interface utilisateur en conséquence.
  readonly sections = signal<CatalogSection[]>([]); //Stocke les sections du catalogue
  readonly activeSection = signal<string>(''); //Stocke la section sélectionnée
  readonly products = signal<Product[]>([]); //Stocke les produits à afficher
  readonly loading = signal(false); //Indique si le chargement est en cours

  async ngOnInit(): Promise<void> {
    const sections = CATALOG_SECTIONS[this.kind()];
    this.sections.set(sections);
    const first = sections[0];
    this.activeSection.set(first.id);
    await this.load(first.collection);
  }

  async selectSection(section: CatalogSection): Promise<void> {
    this.activeSection.set(section.id);
    await this.load(section.collection);
  }

  title(): { eyebrow: string; highlight: string } {
    switch (this.kind()) {
      case 'drinks':
        return { eyebrow: 'Sweet Treats', highlight: "BeanGo's Drinks" };
      case 'ice-cream':
        return { eyebrow: 'Cool Down', highlight: "BeanGo's Icies" };
      default:
        return { eyebrow: 'Sweet Treats', highlight: "BeanGo's Bakeries" };
    }
  }
//Le service utilise items.update(...) pour ajouter l’article au panier. Si l’article existe déjà, il met à jour la quantité. Sinon, il ajoute un nouvel article au tableau items. Ensuite, il ouvre le panier en appelant this.open().
  addToCart(item: CartItem): void {
    this.cart.add(item);
  }

  cardVariant(): 'drinks' | 'bakeries' | 'ice-cream' {
    if (this.kind() === 'drinks') return 'drinks';
    if (this.kind() === 'ice-cream') return 'ice-cream';
    return 'bakeries';
  }

  private async load(collectionName: string): Promise<void> {
    this.products.set(this.productsApi.localProducts(collectionName));
    this.loading.set(false);
    try {
      const remote = await this.productsApi.listByCollection(collectionName);
      if (remote.length) {
        this.products.set(remote);
      }
    } catch {
      // The local catalogue stays visible when the API is unreachable.
    }
  }
}
