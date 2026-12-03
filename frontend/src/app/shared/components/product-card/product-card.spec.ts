import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProductCard } from './product-card';

describe('ProductCard', () => {
  let fixture: ComponentFixture<ProductCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCard],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductCard);
    fixture.componentRef.setInput('product', {
      id: 'c1',
      name: 'Creamy Latte',
      description: 'Smooth espresso with steamed milk.',
      image: '/assets/cart/creamy-latte.png',
      prix: 8,
    });
    fixture.componentRef.setInput('variant', 'bakeries');
    fixture.detectChanges();
  });

  it('shows the product name and the formatted price', () => {
    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('Creamy Latte');
    expect(text).toContain('8');
  });

  it('emits the product when Compose Now is clicked', () => {
    const emitted: string[] = [];
    fixture.componentInstance.added.subscribe((item) => emitted.push(item.name));

    const button = fixture.nativeElement.querySelector('button.compose-now') as HTMLButtonElement;
    button.click();

    expect(emitted).toEqual(['Creamy Latte']);
  });
});
