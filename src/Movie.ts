import { Buyable } from './interfaces';

export default class Movie implements Buyable {
  id: number;
  name: string;
  originalName: string;
  price: number;
  год: number;
  страна: string;
  слоган: string;
  жанр: string[];
  время: string;

  constructor(
    id: number,
    name: string,
    originalName: string,
    price: number,
    год: number,
    страна: string,
    слоган: string,
    жанр: string[],
    время: string
  ) {
    this.id = id;
    this.name = name;
    this.originalName = originalName;
    this.price = price;
    this.год = год;
    this.страна = страна;
    this.слоган = слоган;
    this.жанр = жанр;
    this.время = время;
  }
}