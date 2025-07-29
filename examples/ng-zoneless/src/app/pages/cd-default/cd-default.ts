import { Component, OnInit, viewChild } from '@angular/core'
import { fromEvent } from 'rxjs'
import { Child } from './child/child'
import { Color } from '../../core/color'
import { Counter } from './counter'
import { Text } from '../../shared/components/text/text'
import { Grid } from '../../shared/components/grid/grid'
import { Button } from '../../shared/components/button/button'

@Component({
  selector: 'app-cd-default',
  imports: [Child, Text, Grid, Button],
  templateUrl: './cd-default.html',
  styleUrl: './cd-default.scss',
})
export class CdDefault implements OnInit {
  readonly increment = viewChild.required<Button>('increment');
  readonly incrementObs = viewChild.required<Button>('incrementObs');
  readonly incrementSig = viewChild.required<Button>('incrementSig');

  #renderCounter = 0;

  constructor(
    private readonly color: Color,
    protected readonly counter: Counter,
  ) {}

  ngOnInit() {
    fromEvent(this.increment()['el'], 'click').subscribe(() =>
      this.counter.increment(),
    );
    fromEvent(this.incrementObs()['el'], 'click').subscribe(() =>
      this.counter.incrementObs(),
    );
    fromEvent(this.incrementSig()['el'], 'click').subscribe(() =>
      this.counter.incrementSig(),
    );
  }

  renderCounter() {
    return ++this.#renderCounter;
  }

  changeBackground() {
    return this.color.getRandomColor();
  }
}
