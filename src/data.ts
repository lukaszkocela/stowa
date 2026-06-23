import type {
  NavItem,
  NewsItem,
  Initiative,
  BoardMember,
  DocItem,
  NewsCategory,
} from './types';

export const navItems: NavItem[] = [
  { id: 'onas', label: 'O nas' },
  { id: 'aktualnosci', label: 'Aktualności' },
  { id: 'inicjatywy', label: 'Nasze inicjatywy' },
  { id: 'klub', label: 'Klub wolontariusza' },
  { id: 'dokumenty', label: 'Dokumenty' },
  { id: 'oferta', label: 'Oferta współpracy' },
  { id: 'kontakt', label: 'Kontakt' },
];

export const zarzad: BoardMember[] = [
  { name: '[Imię Nazwisko]', role: 'Prezes Zarządu', initials: 'IN' },
  { name: '[Imię Nazwisko]', role: 'Wiceprezes', initials: 'IN' },
  { name: '[Imię Nazwisko]', role: 'Skarbnik', initials: 'IN' },
  { name: '[Imię Nazwisko]', role: 'Sekretarz', initials: 'IN' },
];

export const komisja: BoardMember[] = [
  { name: '[Imię Nazwisko]', role: 'Przewodniczący', initials: 'IN' },
  { name: '[Imię Nazwisko]', role: 'Członek', initials: 'IN' },
  { name: '[Imię Nazwisko]', role: 'Członek', initials: 'IN' },
];

export const news: NewsItem[] = [
  { id: 'n1', date: '12 czerwca 2026', category: 'Relacja', title: 'Piknik rodzinny w parku miejskim', excerpt: 'Ponad 200 osób, gry, warsztaty i wspólne grillowanie.' },
  { id: 'n2', date: '5 czerwca 2026', category: 'Reportaż', title: 'Dzień otwarty świetlicy', excerpt: 'Pokazaliśmy, jak wygląda u nas zwykłe popołudnie.' },
  { id: 'n3', date: '28 maja 2026', category: 'Relacja', title: 'Zbiórka na obóz letni', excerpt: 'Udało się — jedziemy! Dziękujemy wszystkim darczyńcom.' },
  { id: 'n4', date: '14 maja 2026', category: 'Album', title: 'Warsztaty plastyczne — galeria', excerpt: 'Najlepsze prace młodych artystów w jednym miejscu.' },
];

export const initiatives: Initiative[] = [
  { id: 'i1', category: 'Reportaż', title: 'Świetlica środowiskowa', description: 'Codzienne wsparcie w nauce, posiłek i bezpieczna przestrzeń.' },
  { id: 'i2', category: 'Album', title: 'Obóz letni „Przygoda"', description: 'Dwa tygodnie nad jeziorem dla 40 dzieci.' },
  { id: 'i3', category: 'Relacja', title: 'Warsztaty pasji', description: 'Plastyka, robotyka, sport — odkrywamy talenty.' },
];

export const documents: DocItem[] = [
  { title: 'Statut stowarzyszenia', meta: 'aktualizacja: [data]' },
  { title: 'Uchwały Zarządu', meta: 'zbiór dokumentów' },
  { title: 'Sprawozdania finansowe i merytoryczne', meta: 'rok [rok]' },
  { title: 'Polityka prywatności (RODO)', meta: 'obowiązkowa informacja' },
  { title: 'Standardy ochrony małoletnich', meta: 'wymagane ustawą' },
];

export const tagClass: Record<NewsCategory, string> = {
  'Relacja': 'relacja',
  'Reportaż': 'reportaz',
  'Album': 'album',
};
