import { Breadcrumbs, PageHero } from '../components/Layout.jsx';

export function About() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'О нас' }]} />
      <PageHero eyebrow="О нас" title={<>Магазин техники <em>без лишнего</em></>} text="Технодом помогает выбрать бытовую технику для кухни: понятные характеристики, честные цены и поддержка после покупки." />
      <div className="container section">
        <h2 className="section__title">Кто мы</h2>
        <p>«Технодом» — магазин бытовой техники для кухни: кофемашины, блендеры, чайники, тостеры, миксеры и мультиварки. Мы собрали компактный каталог, чтобы модели было легко сравнить.</p>
        <h2 className="section__title">Как мы работаем</h2>
        <ol><li>Вы выбираете технику в каталоге или сравниваете несколько моделей.</li><li>Оставляете заявку, и менеджер связывается с вами в течение рабочего дня.</li><li>Получаете заказ доставкой за 2–3 дня или забираете самовывозом.</li></ol>
        <h2 className="section__title">Гарантия и поддержка</h2>
        <p>На технику действует официальная гарантия, срок указан в карточке товара. Поможем с выбором и обращением в сервис.</p>
        <h2 className="section__title">Наши принципы</h2>
        <ul className="advantages">
          <li className="advantages__item"><h3 className="advantages__title">Понятные характеристики</h3><p>Мощность, объём и гарантия указаны так, чтобы их можно было сравнить.</p></li>
          <li className="advantages__item"><h3 className="advantages__title">Честные цены</h3><p>Цены на сайте совпадают с ценами при оформлении заявки.</p></li>
          <li className="advantages__item"><h3 className="advantages__title">Поддержка</h3><p>Помогаем с выбором и сервисом после покупки.</p></li>
        </ul>
        <p>Посмотрите <a href="#/catalog">каталог</a> или <a href="#/order">оставьте заявку</a>.</p>
      </div>
    </>
  );
}
