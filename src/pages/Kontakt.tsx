import { Icon } from '../components/Icon';
import { PlaceholderImage } from '../components/PlaceholderImage';

export function Kontakt() {
  return (
    <section className="page">
      <h1>Kontakt</h1>
      <p className="lead">Napisz, zadzwoń albo wpadnij — chętnie odpowiemy.</p>
      <div className="contactgrid" style={{ marginTop: 6 }}>
        <div className="cinfo">
          <div className="crow"><Icon name="mapPin" size={18} /> [ul. Przykładowa 1, 42-200 Częstochowa]</div>
          <div className="crow"><Icon name="mail" size={18} /> [kontakt@nazwadomeny.org.pl]</div>
          <div className="crow"><Icon name="phone" size={18} /> [+48 000 000 000]</div>
          <PlaceholderImage variant="mapph" icon="map" size={26} />
        </div>
        <div className="form">
          <div className="field">
            <label htmlFor="c-name">Imię i nazwisko</label>
            <input id="c-name" type="text" />
          </div>
          <div className="field">
            <label htmlFor="c-mail">E-mail</label>
            <input id="c-mail" type="email" />
          </div>
          <div className="field">
            <label htmlFor="c-subj">Temat</label>
            <input id="c-subj" type="text" />
          </div>
          <div className="field">
            <label htmlFor="c-msg">Wiadomość</label>
            <textarea id="c-msg" />
          </div>
          <button className="btn submit" type="button">Wyślij wiadomość</button>
          <div className="formnote">To prototyp — formularz nie wysyła jeszcze danych.</div>
        </div>
      </div>
    </section>
  );
}
