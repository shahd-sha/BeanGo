export type CatalogKind = 'drinks' | 'bakeries' | 'ice-cream' | 'box';

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  prix: number;
  category?: string;
  size?: 'small' | 'medium' | 'large';
}

export interface CatalogSection {
  id: string;
  label: string;
  collection: string;
}
