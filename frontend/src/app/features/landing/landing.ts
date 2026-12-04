import { AfterViewInit, Component, HostListener, ViewEncapsulation, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '@core';

@Component({
  selector: 'app-landing',
  imports: [RouterLink],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
  encapsulation: ViewEncapsulation.None,
})
export class LandingPage implements AfterViewInit {
  readonly cart = inject(CartService);
  protected activeSection = 'home';
  /** true once the pink hero has scrolled out from under the header */
  protected headerDark = false;

  private readonly sections = ['home', 'our-story', 'contact'];

  ngAfterViewInit(): void {
    this.onScroll();
  }

  scrollTo(id: string, event: Event): void {
    event.preventDefault();
    const el = document.getElementById(id);
    if (!el) {
      return;
    }
    // Home goes to the very top; other sections stop just under the sticky header
    const headerH = this.headerHeight();
    const top = id === 'home' ? 0 : el.getBoundingClientRect().top + window.scrollY - headerH;
    window.scrollTo({ top, behavior: 'smooth' });
    this.activeSection = id;
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  onScroll(): void {
    const headerH = this.headerHeight();
    const hero = document.getElementById('home');

    this.headerDark = hero ? hero.getBoundingClientRect().bottom <= headerH : false;

    // highlight the section currently under the header
    const probe = headerH + 40;
    let current = 'home';
    for (const id of this.sections) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= probe) {
        current = id;
      }
    }
    // at the very bottom the footer (contact) is always active
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = 'contact';
    }
    this.activeSection = current;
  }

  private headerHeight(): number {
    return (document.querySelector('.landing-page header') as HTMLElement | null)?.offsetHeight ?? 0;
  }
}