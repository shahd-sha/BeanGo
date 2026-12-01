import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CartDrawer } from './shared/cart-drawer/cart-drawer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CartDrawer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
