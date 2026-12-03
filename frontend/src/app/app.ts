import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CartDrawer } from '@layouts';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CartDrawer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
