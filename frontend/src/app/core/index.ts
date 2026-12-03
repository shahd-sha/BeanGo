export { AuthService, type UserRole, type AuthUser } from './services/auth.service';
export { CartService } from './services/cart.service';
export { ProductService, CATALOG_SECTIONS } from './services/product.service';
export { OrderService, type KitchenOrder, type OrderStatus, type CreateOrder } from './services/order.service';
export { adminGuard } from './guards/admin.guard';
export { authInterceptor } from './interceptors/auth.interceptor';
export { tunisianPhoneValidator } from './validators/tunisian-phone.validator';
export type { Product, CatalogKind, CatalogSection } from './models/product';
export { type CartItem, toCartItem } from './models/cart-item';
