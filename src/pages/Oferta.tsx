import { useNavigate } from '../nav-context';
import { Icon } from '../components/Icon';

export function Oferta() {
  const navigate = useNavigate();

  return (
    <section className="page">
      <h1>Oferta współpracy</h1>
      <p className="lead">Każda forma wsparcia pomaga nam działać dla dzieci i młodzieży.</p>
      <div className="grid cols-3" style={{ marginTop: 6 }}>
        <div className="card offer">
          <div className="oi"><Icon name="heart" size={24} /></div>
          <h3>Zostań sponsorem</h3>
          <p>Wsparcie firm — pakiety partnerskie, promocja Twojej marki przy naszych wydarzeniach.</p>
          <button className="btn primary" type="button" onClick={() => navigate('kontakt')}>
            Napisz do nas
          </button>
        </div>
        <div className="card offer">
          <div className="oi"><Icon name="percent" size={24} /></div>
          <h3>Przekaż 1,5% podatku</h3>
          <p>W rozliczeniu PIT wpisz nasz numer KRS:</p>
          <span className="mono">KRS: [000 0000 000]</span>
        </div>
        <div className="card offer">
          <div className="oi"><Icon name="gift" size={24} /></div>
          <h3>Darowizna na cele statutowe</h3>
          <p>Numer konta z dopiskiem „Darowizna na cele statutowe":</p>
          <span className="mono">PL00 0000 0000 0000 0000 0000 0000</span>
        </div>
      </div>
    </section>
  );
}
