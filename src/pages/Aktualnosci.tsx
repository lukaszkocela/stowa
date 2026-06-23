import { PlaceholderImage } from '../components/PlaceholderImage';
import { news, tagClass } from '../data';

export function Aktualnosci() {
  return (
    <section className="page">
      <h1>Aktualności</h1>
      <p className="lead">
        Najnowsze wydarzenia, zaproszenia i podsumowania — ze zdjęciami i grafikami.
      </p>
      <div className="grid cols-3" style={{ marginTop: 6 }}>
        {news.map((item) => (
          <article className="card" key={item.id}>
            <PlaceholderImage />
            <div className="cbody">
              <span className={`tag ${tagClass[item.category]}`}>{item.category}</span>
              <div className="date">{item.date}</div>
              <h3>{item.title}</h3>
              <p>{item.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
