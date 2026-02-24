import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-signals',
  imports: [],
  templateUrl: './signals.html',
  styleUrl: './signals.scss',
})
export class Signals {
  counter = signal(0);
  // counter: WritableSignal<number> = signal(0);
  constructor() {
    this.counter.set(5);

    effect(() => {
      console.log('Counter value:', this.counter());
    });
  }

  incrementCounter() {
    this.counter.update((value) => value + 1);
  }

  decrementCounter() {
    this.counter.update((value) => value - 1);
  }
}
