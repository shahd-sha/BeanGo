import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ProductService } from './product.service';

describe('ProductService', () => {
  let service: ProductService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), ProductService],
    });
    service = TestBed.inject(ProductService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads products for a collection', async () => {
    const pending = service.listByCollection('coffee');
    const request = http.expectOne(
      (call) => call.url === 'http://localhost:5000/products' && call.params.get('collection') === 'coffee',
    );

    request.flush([
      {
        id: '11111111-1111-1111-1111-111111111111',
        name: 'Creamy Latte',
        description: 'Smooth espresso with steamed milk.',
        image: '/assets/cart/creamy-latte.png',
        prix: 8,
        category: 'coffee',
      },
    ]);

    const products = await pending;
    expect(products).toHaveLength(1);
    expect(products[0]?.name).toBe('Creamy Latte');
    expect(products[0]?.prix).toBe(8);
  });

  it('keeps a local catalogue when the screen is opened offline', () => {
    expect(service.localProducts('coffee').length).toBeGreaterThan(0);
    expect(service.findLocal('c1')?.name).toBe('Creamy Latte');
  });
});
