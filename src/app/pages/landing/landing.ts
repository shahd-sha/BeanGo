import { AfterViewInit, Component, OnDestroy, ViewEncapsulation, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-landing',
  imports: [RouterLink],
  templateUrl: './landing.html',
  styleUrl: '../../../styles/landing.css',
  encapsulation: ViewEncapsulation.None,
})
export class LandingPage implements AfterViewInit, OnDestroy {
  readonly cart = inject(CartService);
  protected activeSection = 'home';
  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.activeSection = entry.target.getAttribute('id') || 'home';
          }
        }
      },
      { threshold: 0.4 },
    );

    document.querySelectorAll('.landing-page [id]').forEach((section) => this.observer?.observe(section));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  scrollTo(id: string, event: Event): void {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
