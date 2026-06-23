export type Page =
  | 'onas'
  | 'aktualnosci'
  | 'inicjatywy'
  | 'klub'
  | 'dokumenty'
  | 'oferta'
  | 'kontakt';

export type NewsCategory = 'Relacja' | 'Reportaż' | 'Album';

export interface NavItem {
  id: Page;
  label: string;
}

export interface NewsItem {
  id: string;
  date: string;
  category: NewsCategory;
  title: string;
  excerpt: string;
}

export interface Initiative {
  id: string;
  category: NewsCategory;
  title: string;
  description: string;
}

export interface BoardMember {
  name: string;
  role: string;
  initials: string;
}

export interface DocItem {
  title: string;
  meta: string;
}
