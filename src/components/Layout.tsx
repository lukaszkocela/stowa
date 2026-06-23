import type { ReactNode } from 'react';
import type { Page } from '../types';
import { navItems } from '../data';
import { useNavigate } from '../nav-context';
import { Logo } from './Logo';

interface LayoutProps {
  page: Page;
  children: ReactNode;
}

export function Layout({ page, children }: LayoutProps) {
  const navigate = useNavigate();

  return (
    <div className="site">
      <header className="site-header">
        <div className="brand">
          <Logo size={34} />
          <div className="name">
            Stowarzyszenie na Rzecz Dzieci i Młodzieży
            <small>Organizacja pożytku publicznego</small>
          </div>
        </div>
        <button className="header-cta" type="button" onClick={() => navigate('oferta')}>
          Wspieraj nas
        </button>
      </header>

      <nav className="nav" aria-label="Menu strony">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`navlink${page === item.id ? ' active' : ''}`}
            aria-current={page === item.id ? 'page' : undefined}
            onClick={() => navigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <main className="main">{children}</main>

      <footer className="site-footer">
        <div className="frow">
          <button className="flink" type="button" onClick={() => navigate('dokumenty')}>Statut</button>
          <button className="flink" type="button" onClick={() => navigate('dokumenty')}>Sprawozdania</button>
          <button className="flink" type="button" onClick={() => navigate('dokumenty')}>Polityka prywatności (RODO)</button>
          <button className="flink" type="button" onClick={() => navigate('dokumenty')}>Standardy ochrony małoletnich</button>
          <button className="flink" type="button" onClick={() => navigate('kontakt')}>Kontakt</button>
        </div>
        <div className="fkrs">Stowarzyszenie na Rzecz Dzieci i Młodzieży · KRS [000 0000 000] · © 2026</div>
      </footer>
    </div>
  );
}
