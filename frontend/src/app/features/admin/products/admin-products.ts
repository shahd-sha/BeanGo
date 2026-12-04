import { Component, OnInit, ViewEncapsulation, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService, ProductService, Product } from '@core';

@Component({
  selector: 'app-admin-products',
  templateUrl: './admin-products.html',
  styleUrl: './admin-products.css',
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
})
export class AdminProductsPage implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly productService = inject(ProductService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  readonly error = signal<string | null>(null);
  readonly success = signal<string | null>(null);
  readonly isSubmitting = signal<boolean>(false);
  readonly products = signal<Product[]>([]);
  readonly filteredProducts = signal<Product[]>([]);
  readonly loadError = signal<string | null>(null);
  readonly showForm = signal<boolean>(false);
  readonly searchQuery = signal<string>('');

  productForm!: FormGroup;

  readonly categories = [
    { value: 'coffee', label: 'Coffee' },
    { value: 'freshy', label: 'Freshy' },
    { value: 'smoothie', label: 'Smoothie' },
    { value: 'muffins', label: 'Muffins' },
    { value: 'sheesecake', label: 'Cheesecake' },
    { value: 'donuts', label: 'Donuts' },
    { value: 'iceCream', label: 'Ice Cream' },
  ];

  readonly sizes = [
    { value: 'small', label: 'Small' },
    { value: 'medium', label: 'Medium' },
    { value: 'large', label: 'Large' },
  ];

  async ngOnInit(): Promise<void> {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      image: ['', [Validators.required]],
      prix: ['', [Validators.required, Validators.min(0.01)]],
      category: ['', [Validators.required]],
      size: [''],
    });

    await this.loadProducts();
  }

  async loadProducts(): Promise<void> {
    try {
      // Charger tous les produits (sans filtre de collection)
      const allProducts = await this.productService.listByCollection('');
      this.products.set(allProducts);
      this.filteredProducts.set(allProducts);
      this.loadError.set(null);
    } catch (err) {
      this.loadError.set('Impossible de charger les produits. Vérifiez que l\'API est démarrée.');
      console.error('Erreur de chargement:', err);
    }
  }

  onSearchChange(event: Event): void {
    const query = (event.target as HTMLInputElement).value.toLowerCase().trim();
    this.searchQuery.set(query);
    this.filterProducts();
  }

  filterProducts(): void {
    const query = this.searchQuery().toLowerCase();
    
    if (!query) {
      this.filteredProducts.set(this.products());
      return;
    }

    const filtered = this.products().filter(product => {
      const matchName = product.name.toLowerCase().includes(query);
      const matchDescription = product.description.toLowerCase().includes(query);
      const matchCategory = this.getCategoryLabel(product.category || '').toLowerCase().includes(query);
      const matchPrice = product.prix.toString().includes(query);
      
      return matchName || matchDescription || matchCategory || matchPrice;
    });

    this.filteredProducts.set(filtered);
  }

  clearSearch(): void {
    this.searchQuery.set('');
    this.filteredProducts.set(this.products());
  }

  toggleForm(): void {
    this.showForm.update(value => !value);
    if (this.showForm()) {
      this.productForm.reset();
      this.error.set(null);
      this.success.set(null);
    }
  }

  async onSubmit(): Promise<void> {
    if (this.productForm.invalid) {
      this.error.set('Veuillez remplir tous les champs obligatoires correctement.');
      return;
    }

    this.isSubmitting.set(true);
    this.error.set(null);
    this.success.set(null);

    try {
      const productData: Omit<Product, 'id'> = {
        name: this.productForm.value.name,
        description: this.productForm.value.description,
        image: this.productForm.value.image,
        prix: parseFloat(this.productForm.value.prix),
        category: this.productForm.value.category,
        size: this.productForm.value.size || undefined,
      };

      await this.productService.createProduct(productData);
      this.success.set('Produit ajouté avec succès!');
      this.productForm.reset();
      
      // Recharger la liste des produits
      await this.loadProducts();
      
      // Fermer le formulaire après 2 secondes
      setTimeout(() => {
        this.showForm.set(false);
        this.success.set(null);
      }, 2000);
    } catch (err: any) {
      console.error('Erreur lors de l\'ajout du produit:', err);
      
      if (err.status === 401) {
        this.error.set('Erreur d\'authentification. Veuillez vous reconnecter.');
      } else if (err.status === 403) {
        this.error.set('Accès refusé. Vous devez être administrateur.');
      } else if (err.status === 404) {
        this.error.set('Catégorie invalide. Vérifiez le slug de la catégorie.');
      } else if (err.status === 400) {
        this.error.set('Données invalides. Vérifiez tous les champs.');
      } else {
        this.error.set('Erreur lors de l\'ajout du produit. Vérifiez que l\'API est démarrée.');
      }
    } finally {
      this.isSubmitting.set(false);
    }
  }

  async deleteProduct(product: Product): Promise<void> {
    if (!confirm(`Êtes-vous sûr de vouloir supprimer "${product.name}" ?`)) {
      return;
    }

    try {
      await this.productService.deleteProduct(product.id);
      this.success.set(`"${product.name}" a été supprimé avec succès.`);
      
      // Retirer le produit de la liste
      this.products.update(products => products.filter(p => p.id !== product.id));
      this.filterProducts(); // Re-filtrer après suppression
      
      // Effacer le message après 3 secondes
      setTimeout(() => this.success.set(null), 3000);
    } catch (err: any) {
      console.error('Erreur lors de la suppression:', err);
      
      if (err.status === 401) {
        this.error.set('Erreur d\'authentification. Veuillez vous reconnecter.');
      } else if (err.status === 403) {
        this.error.set('Accès refusé. Vous devez être administrateur.');
      } else if (err.status === 404) {
        this.error.set('Produit introuvable.');
      } else {
        this.error.set('Erreur lors de la suppression. Vérifiez que l\'API est démarrée.');
      }
      
      // Effacer le message d'erreur après 5 secondes
      setTimeout(() => this.error.set(null), 5000);
    }
  }

  getCategoryLabel(slug: string): string {
    return this.categories.find(c => c.value === slug)?.label || slug;
  }

  goToOrders(): void {
    void this.router.navigateByUrl('/admin/orders');
  }

  logout(): void {
    this.auth.logout();
    void this.router.navigateByUrl('/');
  }
}
