import { PlaceholderImage } from '../components/PlaceholderImage';
import { initiatives, tagClass } from '../data';

export function Inicjatywy() {
  return (
    <section className="page">
      <h1>Nasze inicjatywy</h1>
      <p className="lead">
        Stałe programy i akcje — z relacjami, reportażami i albumami zdjęć.
      </p>
      <div className="grid cols-3" style={{ marginTop: 6 }}>
        {initiatives.map((it) => (
          <article className="card" key={it.id}>
            <PlaceholderImage />
            <div className="cbody">
              <span className={`tag ${tagClass[it.category]}`}>{it.category}</span>
              <h3>{it.title}</h3>
              <p>{it.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
