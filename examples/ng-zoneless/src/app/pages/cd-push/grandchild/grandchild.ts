import { ChangeDetectionStrategy, Component, OnInit, signal, viewChild } from '@angular/core'
import { AsyncPipe } from '@angular/common'
import { Color } from '../../../core/color'
import { Counter } from '../counter'
import { Text } from '../../../shared/components/text/text'
import { Grid } from '../../../shared/components/grid/grid'
import { Button } from '../../../shared/components/button/button'

@Component({
  selector: 'app-grandchild',
  imports: [AsyncPipe, Text, Grid, Button],
  templateUrl: './grandchild.html',
  styleUrl: './grandchild.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Grandchild implements OnInit {
  readonly incBtn = viewChild.required<Button>('incBtn');
  readonly incSigBtn = viewChild.required<Button>('incSigBtn');

  counter = 0;
  counterSignal = signal(0);
  #renderCounter = 0;

  constructor(
    private readonly colorService: Color,
    protected readonly counterService: Counter,
  ) {}

  ngOnInit() {
    this.incBtn()['el'].addEventListener('click', () => this.increment());
    this.incSigBtn()['el'].addEventListener('click', () => this.incrementSig());
  }

  renderCounter() {
    return ++this.#renderCounter;
  }

  changeBackground() {
    return this.colorService.getRandomColor();
  }

  increment() {
    this.counter++;
  }

  incrementSig() {
    this.counterSignal.update((v) => v + 1);
  }
}
