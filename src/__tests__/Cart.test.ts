import Cart from '../Cart';
import Movie from '../Movie';

describe('Cart', () => {
  let cart: Cart;
  let movie1: Movie;
  let movie2: Movie;

  beforeEach(() => {
    cart = new Cart();
    movie1 = new Movie(
      1, 'Мстители', 'The Avengers', 500,
      2012, 'США', 'Avengers Assemble!',
      ['фантастика', 'боевик'], '137 мин. / 02:17'
    );
    movie2 = new Movie(
      2, 'Тёмный рыцарь', 'The Dark Knight', 400,
      2008, 'США', 'Why so serious?',
      ['боевик', 'драма'], '152 мин. / 02:32'
    );
  });

  test('should add item to cart', () => {
    cart.add(movie1);
    expect(cart.getItems()).toHaveLength(1);
  });

  test('should not add duplicate movie', () => {
    cart.add(movie1);
    cart.add(movie1);
    expect(cart.getItems()).toHaveLength(1);
  });

  test('should add different movies', () => {
    cart.add(movie1);
    cart.add(movie2);
    expect(cart.getItems()).toHaveLength(2);
  });

  test('should calculate total price', () => {
    cart.add(movie1);
    cart.add(movie2);
    expect(cart.getTotalPrice()).toBe(900);
  });

  test('should calculate total price with discount', () => {
    cart.add(movie1);
    cart.add(movie2);
    expect(cart.getTotalPriceWithDiscount(10)).toBe(810);
  });

  test('should remove item by id', () => {
    cart.add(movie1);
    cart.add(movie2);
    cart.removeById(1);
    expect(cart.getItems()).toHaveLength(1);
    expect(cart.getItems()[0].id).toBe(2);
  });

  test('should return empty array when removing last item', () => {
    cart.add(movie1);
    cart.removeById(1);
    expect(cart.getItems()).toHaveLength(0);
  });
});