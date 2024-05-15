import { Component, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  actions = signal<string[]>([]);
  counter = signal(0);
  doubleCounter = computed(() => this.counter() * 2);

  constructor() {
    effect(() => {
      console.log('counter: ', this.counter());
      console.log('double counter: ', this.doubleCounter());
    });
  }

  increment() {
    this.counter.set(this.counter() + 1);
    this.actions.update((oldActions) => [...oldActions, 'INCREMENTO']);
  }

  decrement() {
    this.counter.update((oldCounter) => oldCounter - 1);
    this.actions.update((oldActions) => [...oldActions, 'DECREMENTO']);
  }

  reset() {
    this.counter.set(0);
    this.actions.set([]);
  }
}
