import { Buyable } from './interfaces';

export default class Cart {
  private items: Buyable[] = [];

  add(item: Buyable): void {
    if (this.items.find((i) => i.id === item.id)) {
      return;
    }
    this.items.push(item);
  }

  getItems(): Buyable[] {
    return [...this.items];
  }

  getTotalPrice(): number {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }

  getTotalPriceWithDiscount(discountPercent: number): number {
    const total = this.getTotalPrice();
    return total * (1 - discountPercent / 100);
  }

  removeById(id: number): void {
    this.items = this.items.filter((item) => item.id !== id);
  }
}