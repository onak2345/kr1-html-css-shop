import { Breadcrumbs, PageHero } from '../components/Layout.jsx';
import { ContactList } from '../components/Footer.jsx';
import { FormStatus, useFormSubmit } from '../components/useFormSubmit.jsx';

export function Contacts() {
  const [status, onSubmit] = useFormSubmit();
  return (
    <>
      <Breadcrumbs items={[{ label: 'Контакты' }]} />
      <PageHero eyebrow="Контакты" title={<>Свяжитесь <em>с нами</em></>} text="Ответим на вопросы о технике, доставке и гарантии. Напишите нам или оставьте заявку." />
      <div className="container section contacts-layout">
        <section aria-labelledby="contacts-title">
          <h2 className="section__title section__title--small" id="contacts-title">Как с нами связаться</h2>
          <ContactList className="contact-list--page" />
          <p>Хотите выбрать технику? <a href="#/order">Оставьте заявку</a>.</p>
        </section>
        <section aria-labelledby="feedback-title">
          <h2 className="section__title section__title--small" id="feedback-title">Форма обратной связи</h2>
          <form className="order-form order-form--single" action="#" onSubmit={onSubmit}>
            <div className="order-form__group">
              <label className="order-form__label" htmlFor="fb-name">Имя *</label>
              <input className="order-form__input" id="fb-name" name="name" type="text" autoComplete="name" required minLength={2} />
            </div>
            <div className="order-form__group">
              <label className="order-form__label" htmlFor="fb-email">E-mail *</label>
              <input className="order-form__input" id="fb-email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="order-form__group">
              <label className="order-form__label" htmlFor="fb-message">Сообщение *</label>
              <textarea className="order-form__textarea" id="fb-message" name="message" required maxLength={500}></textarea>
            </div>
            <div className="order-form__group order-form__group--check">
              <input id="fb-agree" name="agree" type="checkbox" required />
              <label htmlFor="fb-agree">Согласен на обработку персональных данных *</label>
            </div>
            <FormStatus status={status} />
            <button className="button" type="submit">Отправить</button>
          </form>
        </section>
      </div>
    </>
  );
}
