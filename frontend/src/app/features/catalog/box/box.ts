import { Component, ViewEncapsulation } from '@angular/core';
import { StoreNavbar } from '@layouts';
import { CatalogPage } from '../catalog';

@Component({
  selector: 'app-box',
  imports: [StoreNavbar, CatalogPage],
  templateUrl: './box.html',
  styleUrl: '../catalog.css',
  encapsulation: ViewEncapsulation.None,
})
export class BoxPage {}
