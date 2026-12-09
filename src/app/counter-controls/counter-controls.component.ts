import { Component } from '@angular/core';

import { CounterService } from '../counter.service';
import { Store } from '@ngrx/store';
import { DecrementAction } from '../store/counter.actions';
import { CounterActions } from '../store/action-types';

@Component({
  selector: 'app-counter-controls',
  templateUrl: './counter-controls.component.html',
  styleUrls: ['./counter-controls.component.css'],
  standalone: true,
})
export class CounterControlsComponent {
  // constructor(private counterService: CounterService) {}
  increment() {
    // this.counterService.increment();
    //component dispatch the action
    this.store.dispatch(CounterActions.increment({ val: 2 }));
  }
  decrement() {
    // this.counterService.decrement();
    this.store.dispatch(new CounterActions.DecrementAction(2));
  }

  constructor(private store: Store<{ counter: number }>) {}
}
