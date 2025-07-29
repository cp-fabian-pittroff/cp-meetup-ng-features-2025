import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Color {
  #colors = [
    '#EF476F',
    '#FFD166',
    '#06D6A0',
    '#118AB2',
    '#1E90FF',
    '#1f89a8',
    '#a13d7d',
    '#61988E',
    '#A0B2A6',
    '#CBBFBB',
    '#dd7749',
  ];

  public getRandomColor() {
    return this.#colors[Math.floor(Math.random() * this.#colors.length)];
  }
}
