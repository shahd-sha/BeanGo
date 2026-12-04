import { Component, OnInit, ViewEncapsulation, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService, ProductService, Product } from '@core';

@Component({
  selector: 'app-admin-products',
  templateUrl: './admin-products.html',
  styleUrl: './admin-products.css',
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  imports: [ReactiveFormsModule],
})
export class AdminProductsPage implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly productService = inject(ProductService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  readonly error = signal<string | null>(null);
  readonly success = signal<string | null>(null);
  readonly isSubmitting = signal<boolean>(false);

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

  ngOnInit(): void {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      image: ['', [Validators.required]],
      prix: ['', [Validators.required, Validators.min(0.01)]],
      category: ['', [Validators.required]],
      size: [''],
    });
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

  goToOrders(): void {
    void this.router.navigateByUrl('/admin/orders');
  }

  logout(): void {
    this.auth.logout();
    void this.router.navigateByUrl('/');
  }
}
