import { Icon } from '../components/Icon';

export function Klub() {
  return (
    <section className="page">
      <h1>Klub Wolontariusza</h1>
      <p className="lead">Dołącz do ludzi, którzy realnie zmieniają okolicę na lepsze.</p>

      <div className="grid cols-2" style={{ marginTop: 6, alignItems: 'start' }}>
        <div className="sect" style={{ marginTop: 0 }}>
          <h2>Regulamin Klubu</h2>
          <p className="prose" style={{ fontSize: 14, color: 'var(--muted)' }}>
            Zasady udziału, prawa i obowiązki wolontariuszy oraz zakres działań. Pełna treść w
            dokumencie do pobrania.
          </p>
          <a className="dl inline-dl" href="#" onClick={(e) => e.preventDefault()}>
            <Icon name="download" size={16} /> Pobierz regulamin (PDF)
          </a>
        </div>

        <div className="sect" style={{ marginTop: 0 }}>
          <h2>Dołącz do nas</h2>
          <div className="form">
            <div className="field">
              <label htmlFor="k-name">Imię i nazwisko</label>
              <input id="k-name" type="text" placeholder="Jak się nazywasz?" />
            </div>
            <div className="field">
              <label htmlFor="k-mail">E-mail</label>
              <input id="k-mail" type="email" placeholder="twoj@email.pl" />
            </div>
            <div className="field">
              <label htmlFor="k-msg">Dlaczego chcesz dołączyć?</label>
              <textarea id="k-msg" placeholder="Napisz kilka słów o sobie" />
            </div>
            <button className="btn submit" type="button">Wyślij zgłoszenie</button>
            <div className="formnote">To prototyp — formularz nie wysyła jeszcze danych.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
