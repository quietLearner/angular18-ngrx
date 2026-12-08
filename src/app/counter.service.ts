import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CounterService {
  counter = 0; //counter stores the value
  counterChanged = new Subject<number>(); // This creates a channel for announcing counter updates
  // creates an RxJS object that can send values to listeners.

  increment() {
    this.counter++;
    this.counterChanged.next(this.counter); //subject announces updates
  }

  decrement() {
    this.counter--;
    this.counterChanged.next(this.counter);
  }
}
