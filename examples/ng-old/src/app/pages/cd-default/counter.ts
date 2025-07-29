import { Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Counter {
  counter = 0;
  counter$ = new BehaviorSubject<number>(0);
  counterSignal = signal(0);

  increment() {
    this.counter++;
  }

  incrementObs() {
    this.counter$.next(this.counter$.value + 1);
  }

  incrementSig() {
    this.counterSignal.update((v) => v + 1);
  }
}
