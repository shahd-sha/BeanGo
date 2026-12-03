import { Component, OnInit, ViewEncapsulation, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CartService, Product, ProductService, toCartItem } from '@core';
import { StoreNavbar } from '@layouts';
import { TndPipe } from '@shared/pipes/tnd.pipe';

@Component({
  selector: 'app-product-detail',
  imports: [StoreNavbar, RouterLink, TndPipe],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
  encapsulation: ViewEncapsulation.None,
})
export class ProductDetailPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly productsApi = inject(ProductService);
  private readonly cart = inject(CartService);

  readonly product = signal<Product | null>(null);
  readonly missing = signal(false);
  readonly size = signal<'small' | 'medium' | 'large' | null>(null);

  async ngOnInit(): Promise<void> {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    try {
      this.product.set(await this.productsApi.getById(id));
    } catch {
      const local = this.productsApi.findLocal(id);
      if (local) {
        this.product.set(local);
      } else {
        this.missing.set(true);
      }
    }
  }

  price(): number {
    const product = this.product();
    if (!product) {
      return 0;
    }
    const base = Number(product.prix) || 0;
    if (product.category && !['coffee', 'freshy', 'smoothie'].includes(product.category)) {
      return base;
    }
    if (this.size() === 'medium') return base + 1;
    if (this.size() === 'large') return base + 2;
    return base;
  }

  setSize(choice: string): void {
    if (choice === 'small' || choice === 'medium' || choice === 'large') {
      this.size.set(choice);
    }
  }

  addToCart(): void {
    const product = this.product();
    if (!product) {
      return;
    }
    this.cart.add(toCartItem(product, this.size() ?? undefined, this.price()));
  }
}
