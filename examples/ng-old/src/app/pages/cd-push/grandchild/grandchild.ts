import { ChangeDetectionStrategy, Component, OnInit, signal, ViewChild } from '@angular/core'
import { AsyncPipe } from '@angular/common'
import { Color } from '../../../core/color'
import { Counter } from '../counter'
import { Text } from '../../../shared/components/text/text'
import { Button } from '../../../shared/components/button/button'
import { Grid } from '../../../shared/components/grid/grid'

@Component({
  selector: 'app-grandchild',
  imports: [AsyncPipe, Text, Button, Grid],
  templateUrl: './grandchild.html',
  styleUrl: './grandchild.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Grandchild implements OnInit {
  @ViewChild('incBtn', { static: true }) incBtn!: Button;
  @ViewChild('incSigBtn', { static: true }) incSigBtn!: Button;

  counter = 0;
  counterSignal = signal(0);
  #renderCounter = 0;

  constructor(
    private readonly colorService: Color,
    protected readonly counterService: Counter,
  ) {}

  ngOnInit() {
    this.incBtn['el'].addEventListener('click', () => this.increment());
    this.incSigBtn['el'].addEventListener('click', () => this.incrementSig());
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
