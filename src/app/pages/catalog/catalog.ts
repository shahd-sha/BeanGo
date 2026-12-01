import { Component, OnInit, ViewEncapsulation, inject, input, signal } from '@angular/core';
import { CatalogKind, CatalogSection, Product } from '../../core/models/product';
import { CATALOG_SECTIONS, ProductService } from '../../core/services/product.service';
import { ProductCard } from '../../shared/product-card/product-card';
import { StoreNavbar } from '../../shared/store-navbar/store-navbar';

@Component({
  selector: 'app-catalog',
  imports: [StoreNavbar, ProductCard],
  templateUrl: './catalog.html',
  styleUrl: '../../../styles/catalog.css',
  encapsulation: ViewEncapsulation.None,
})
export class CatalogPage implements OnInit {
  private readonly productsApi = inject(ProductService);

  readonly kind = input<Exclude<CatalogKind, 'box'>>('drinks');
  readonly embed = input(false);

  readonly sections = signal<CatalogSection[]>([]);
  readonly activeSection = signal<string>('');
  readonly products = signal<Product[]>([]);
  readonly loading = signal(false);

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
        return { eyebrow: 'Cool Down', highlight: "BeanGo's Ice Creams" };
      default:
        return { eyebrow: 'Sweet Treats', highlight: "BeanGo's Bakeries" };
    }
  }

  cardVariant(): 'drinks' | 'bakeries' | 'ice-cream' {
    if (this.kind() === 'drinks') return 'drinks';
    if (this.kind() === 'ice-cream') return 'ice-cream';
    return 'bakeries';
  }

  private async load(collectionName: string): Promise<void> {
    this.products.set(this.productsApi.localProducts(collectionName));
    this.loading.set(false);
    const remote = await this.productsApi.listByCollection(collectionName);
    if (remote.length) {
      this.products.set(remote);
    }
  }
}
