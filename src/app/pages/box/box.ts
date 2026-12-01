import { Component, ViewEncapsulation } from '@angular/core';
import { CatalogPage } from '../catalog/catalog';
import { StoreNavbar } from '../../shared/store-navbar/store-navbar';

@Component({
  selector: 'app-box',
  imports: [StoreNavbar, CatalogPage],
  templateUrl: './box.html',
  styleUrl: '../../../styles/catalog.css',
  encapsulation: ViewEncapsulation.None,
})
export class BoxPage {}
