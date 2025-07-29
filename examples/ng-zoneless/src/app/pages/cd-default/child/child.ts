import { Component, input } from '@angular/core';
import { Grandchild} from '../grandchild/grandchild';
import { Color } from '../../../core/color'
import { Text } from '../../../shared/components/text/text'

@Component({
  selector: 'app-child',
  imports: [Grandchild, Text],
  templateUrl: './child.html',
  styleUrl: './child.scss',
})
export class Child{
  label = input<string>('Child Component');
  #renderCounter = 0;

  constructor(private readonly color: Color) {}

  renderCounter() {
    return ++this.#renderCounter;
  }

  changeBackground() {
    return this.color.getRandomColor();
  }
}
