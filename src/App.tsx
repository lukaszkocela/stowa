import { useState } from 'react';
import type { FC } from 'react';
import type { Page } from './types';
import { NavContext } from './nav-context';
import { Layout } from './components/Layout';
import { ONas } from './pages/ONas';
import { Aktualnosci } from './pages/Aktualnosci';
import { Inicjatywy } from './pages/Inicjatywy';
import { Klub } from './pages/Klub';
import { Dokumenty } from './pages/Dokumenty';
import { Oferta } from './pages/Oferta';
import { Kontakt } from './pages/Kontakt';

const pages: Record<Page, FC> = {
  onas: ONas,
  aktualnosci: Aktualnosci,
  inicjatywy: Inicjatywy,
  klub: Klub,
  dokumenty: Dokumenty,
  oferta: Oferta,
  kontakt: Kontakt,
};

export default function App() {
  const [page, setPage] = useState<Page>('onas');

  const navigate = (next: Page): void => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const Current = pages[page];

  return (
    <NavContext.Provider value={navigate}>
      <Layout page={page}>
        <Current />
      </Layout>
    </NavContext.Provider>
  );
}
