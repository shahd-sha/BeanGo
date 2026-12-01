import { Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Slide {
  title: string;
  subtitle: string;
  background: string;
  image: string;
  cta: string;
  link: string;
}

@Component({
  selector: 'app-shop-home',
  imports: [RouterLink],
  templateUrl: './shop-home.html',
  styleUrl: '../../../styles/shop-home.css',
  encapsulation: ViewEncapsulation.None,
})
export class ShopHomePage {
  readonly colors = ['#EB5282', '#C5764C', '#5A1428', '#78A3C0'];
  readonly slides: Slide[] = [
    {
      title: 'Fluffy',
      subtitle: 'Soft, sweet donuts that feel lovely<br>in every bite.',
      background: '#EB5282',
      image: '/assets/images/3donuts.png',
      cta: 'choose your bakery',
      link: '/bakeries',
    },
    {
      title: 'Bold',
      subtitle: 'Your daily dose of energy.<br>Strong, rich coffee that is hot to last.',
      background: '#C5764C',
      image: '/assets/images/coffee.png',
      cta: 'choose your drink',
      link: '/drinks',
    },
    {
      title: 'Freshy',
      subtitle: 'Fresh, creamy ice cream that melts<br>in your mouth.',
      background: '#5A1428',
      image: '/assets/images/icecream.png',
      cta: 'choose your flavor',
      link: '/ice-cream',
    },
    {
      title: 'Sweet',
      subtitle: 'Perfect combinations of our best products<br>in special gift boxes.',
      background: '#78A3C0',
      image: '/assets/images/box1.png',
      cta: 'compose your box',
      link: '/box',
    },
  ];

  readonly categories = [
    { label: 'bakeries', image: '/assets/images/donuts1.png' },
    { label: 'Drinks', image: '/assets/images/icedcoffee.png' },
    { label: 'iceCream', image: '/assets/images/vanille.png' },
    { label: 'Box', image: '/assets/images/box.png' },
  ];

  activeIndex = 0;

  next(): void {
    this.activeIndex = (this.activeIndex + 1) % this.slides.length;
  }

  prev(): void {
    this.activeIndex = this.activeIndex === 0 ? this.slides.length - 1 : this.activeIndex - 1;
  }

  goTo(index: number): void {
    this.activeIndex = index;
  }
}
