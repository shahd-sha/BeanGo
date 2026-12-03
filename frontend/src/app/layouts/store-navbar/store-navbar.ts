import { Component, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '@core';

@Component({
  selector: 'app-store-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './store-navbar.html',
})
export class StoreNavbar {
  readonly cart = inject(CartService);
  readonly embed = input(false);
}
