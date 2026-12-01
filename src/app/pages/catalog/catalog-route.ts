import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { CatalogKind } from '../../core/models/product';
import { CatalogPage } from './catalog';

@Component({
  selector: 'app-catalog-route',
  imports: [CatalogPage],
  template: `<app-catalog [kind]="kind()" />`,
})
export class CatalogRoute {
  private readonly route = inject(ActivatedRoute);
  readonly kind = toSignal(
    this.route.data.pipe(
      map((data) => (data['kind'] as Exclude<CatalogKind, 'box'>) ?? 'drinks'),
    ),
    { initialValue: 'drinks' as Exclude<CatalogKind, 'box'> },
  );
}
