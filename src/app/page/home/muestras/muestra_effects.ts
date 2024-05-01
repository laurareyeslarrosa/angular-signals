import { Component, signal, effect, Injector, untracked } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as lodash from 'lodash';

const data = signal(['test'], { equal: lodash.isEqual });

// Even though this is a different array instance, the deep equality
// function will consider the values to be equal, and the signal won't
// trigger any updates.
data.set(['test']);

@Component({
  selector: 'app-effects',
  standalone: true,
  imports: [CommonModule],
})
export class EffectComponent {
  counter = signal(0);
  readonly counter_one = signal(0);
  counter_two = signal(0);
  user = signal('default username');

  // Name the effect
  private counterEffect = effect(() => {
    console.log(`The count is: ${this.counter_one()})`);
  });

  constructor(private injector: Injector) {
    // Register a new effect
    effect(() => console.log('the count is: ' + this.counter()));
  }

  // Set an injector into a new effect
  initializeEffect(): void {
    effect(
      () => {
        console.log(`The count is: ${this.counter_two()})`);
      },
      { injector: this.injector }
    );
  }

  // Update an user and run effect (except in counter)
  updateUser() {
    effect(() => {
      this.user();
      console.log(
        `User set to ${this.user()} and the counter is ${untracked(() =>
          this.counter()
        )}`
      );
    });
  }
}
