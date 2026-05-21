import Cart from './Cart';
import Movie from './Movie';

const cart = new Cart();

const avengers = new Movie(
  1,
  'Мстители',
  'The Avengers',
  500,
  2012,
  'США',
  'Avengers Assemble!',
  ['фантастика', 'боевик', 'фэнтези', 'приключения'],
  '137 мин. / 02:17'
);

const darkKnight = new Movie(
  2,
  'Тёмный рыцарь',
  'The Dark Knight',
  400,
  2008,
  'США',
  'Why so serious?',
  ['боевик', 'драма', 'криминал'],
  '152 мин. / 02:32'
);

cart.add(avengers);
cart.add(darkKnight);

console.log('Товары в корзине:', cart.getItems());
console.log('Сумма без скидки:', cart.getTotalPrice());
console.log('Сумма со скидкой 10%:', cart.getTotalPriceWithDiscount(10));

cart.removeById(1);
console.log('После удаления Мстителей:', cart.getItems());