import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-basic',
  standalone: true,
  imports: [CommonModule],
})
export class BasicComponent {
  counter = signal(0);

  constructor() {
    console.log(this.counter());
  }

  setValue(value: number) {
    this.counter.set(value);
  }

  setValueAlternative() {
    this.counter.set(this.counter() + 1);
  }

  updateValue(value: number) {
    this.counter.update((currentValue) => currentValue + value);
  }
}
