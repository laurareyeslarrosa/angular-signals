import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-basic-concepts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './basic-concepts.component.html',
  styleUrl: './basic-concepts.component.scss',
})
export class BasicConceptsComponent {
  // Counter function without signals

  actions: string[] = [];
  counter = 0;

  increment() {
    this.counter++;
    this.actions.push('INCREMENTO');
  }

  decrement() {
    this.counter--;
    this.actions.push('DECREMENTO');
  }

  reset() {
    this.counter = 0;
    this.actions = [];
  }
}
