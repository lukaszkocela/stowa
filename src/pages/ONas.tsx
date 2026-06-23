import { useNavigate } from '../nav-context';
import { PlaceholderImage } from '../components/PlaceholderImage';
import { zarzad, komisja } from '../data';

export function ONas() {
  const navigate = useNavigate();

  return (
    <section className="page">
      <div className="hero">
        <div>
          <h1>Razem dla dzieci i młodzieży</h1>
          <p>
            Wspieramy rozwój, bezpieczeństwo i pasje młodych ludzi z naszej okolicy — przez
            świetlicę, warsztaty, wyjazdy i wolontariat.
          </p>
          <button className="btn primary" type="button" onClick={() => navigate('klub')}>
            Dołącz jako wolontariusz
          </button>
          <button className="btn ghost" type="button" onClick={() => navigate('oferta')}>
            Przekaż 1,5%
          </button>
        </div>
        <PlaceholderImage variant="hero-img" size={26} />
      </div>

      <div className="sect prose">
        <h2>Co robimy i dlaczego</h2>
        <p>
          Działamy lokalnie, bo wierzymy, że każde dziecko zasługuje na bezpieczne miejsce,
          dobrego dorosłego obok i szansę na rozwijanie pasji. Prowadzimy zajęcia, organizujemy
          wypoczynek i budujemy społeczność wokół młodych ludzi i ich rodzin.
        </p>
        <p>
          <span className="fill">[Tu uzupełnijcie:</span> krótka historia stowarzyszenia, misja,
          cele statutowe i obszar działania.]
        </p>
      </div>

      <div className="sect">
        <h2>Zarząd</h2>
        <div className="grid cols-4">
          {zarzad.map((m) => (
            <div className="card member" key={m.role}>
              <span className="avatar">{m.initials}</span>
              <span className="nm">{m.name}</span>
              <span className="role">{m.role}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="sect">
        <h2>Komisja Rewizyjna</h2>
        <div className="grid cols-3">
          {komisja.map((m, i) => (
            <div className="card member" key={i}>
              <span className="avatar">{m.initials}</span>
              <span className="nm">{m.name}</span>
              <span className="role">{m.role}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
