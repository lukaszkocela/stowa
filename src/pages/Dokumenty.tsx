import { Icon } from '../components/Icon';
import { documents } from '../data';

export function Dokumenty() {
  return (
    <section className="page">
      <h1>Dokumenty</h1>
      <p className="lead">Statut, uchwały, sprawozdania i dokumenty wymagane prawem.</p>
      <div className="doclist" style={{ marginTop: 6 }}>
        {documents.map((doc) => (
          <div className="docrow" key={doc.title}>
            <Icon name="file" size={22} />
            <div className="meta">
              <div className="t">{doc.title}</div>
              <div className="d">{doc.meta}</div>
            </div>
            <a className="dl" href="#" onClick={(e) => e.preventDefault()}>Pobierz</a>
          </div>
        ))}
      </div>
    </section>
  );
}
