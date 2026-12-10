import { site } from '../data/site.js';
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from './Icons.jsx';

function mapUrls() {
  const { lat, lon, zoom } = site.map;
  const d = 0.004;
  const bbox = [lon - d * 2, lat - d, lon + d * 2, lat + d].join('%2C');
  return {
    embed: `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`,
    open: `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=${zoom}/${lat}/${lon}`,
  };
}

export function ContactList({ className = '' }) {
  return (
    <ul className={`contact-list ${className}`}>
      <li className="contact-list__item"><PhoneIcon /><a href={site.phoneHref}><span className="visually-hidden">Телефон: </span>{site.phone}</a></li>
      <li className="contact-list__item"><ClockIcon /><span><span className="visually-hidden">Часы работы: </span>{site.hours}</span></li>
      <li className="contact-list__item"><MailIcon /><a href={`mailto:${site.email}`}><span className="visually-hidden">Почта: </span>{site.email}</a></li>
      <li className="contact-list__item"><PinIcon /><span><span className="visually-hidden">Адрес: </span>{site.address}</span></li>
    </ul>
  );
}

export function Footer() {
  const map = mapUrls();
  return (
    <footer className="site-footer">
      <div className="foot">
        <div>
          <p className="site-footer__logo">Техно<span className="site-header__logo-accent">дом</span></p>
          <p className="site-footer__text">Бытовая техника для кухни и дома.</p>
          <p className="foot__links"><a href="#/catalog">Каталог</a><a href="#/about">О нас</a><a href="#/contacts">Контакты</a><a href="#/order">Заявка</a></p>
          <p className="foot__links">{site.social.map((x) => <a key={x.id} href={x.href} target="_blank" rel="noopener noreferrer">{x.label}</a>)}</p>
        </div>
        <div>
          <ContactList className="contact-list--dark" />
          <p className="site-footer__text">{site.pickup.title}: храним готовый заказ 3 дня.</p>
        </div>
        <div>
          <iframe className="map" title={`Карта: ${site.address}`} src={map.embed} loading="lazy" />
          <a className="foot__map" href={map.open} target="_blank" rel="noopener noreferrer">Открыть карту</a>
        </div>
      </div>
      <p className="site-footer__copy">&copy; 2026 Технодом</p>
    </footer>
  );
}
