import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  ViewChild,
} from '@angular/core';
import { fromEvent } from 'rxjs';
import { Color } from '../../core/color'
import { Counter } from './counter'
import { Child } from './child/child'
import { Text } from '../../shared/components/text/text'
import { Button } from '../../shared/components/button/button'
import { Grid } from '../../shared/components/grid/grid'

@Component({
  selector: 'app-cd-push',
  standalone: true,
  imports: [Child, Text, Button, Grid],
  templateUrl: './cd-push.html',
  styleUrl: './cd-push.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CdPush implements OnInit {
  @ViewChild('increment', { static: true }) increment!: Button;
  @ViewChild('incrementObs', { static: true }) incrementObs!: Button;
  @ViewChild('incrementSig', { static: true }) incrementSig!: Button;

  #renderCounter = 0;

  constructor(
    private readonly colorService: Color,
    protected readonly counterService: Counter,
  ) {}

  ngOnInit() {
    fromEvent(this.increment['el'], 'click').subscribe(() =>
      this.counterService.increment(),
    );
    fromEvent(this.incrementObs['el'], 'click').subscribe(() =>
      this.counterService.incrementObs(),
    );
    fromEvent(this.incrementSig['el'], 'click').subscribe(() =>
      this.counterService.incrementSig(),
    );
  }

  renderCounter() {
    return ++this.#renderCounter;
  }

  changeBackground() {
    return this.colorService.getRandomColor();
  }
}
