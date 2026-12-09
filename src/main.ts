import { bootstrapApplication } from '@angular/platform-browser';

import { AppComponent } from './app/app.component';
import { provideStore } from '@ngrx/store';
import { counterReducer } from './app/store/counter.reducer';
import { CounterAction } from './app/store/counter.actions';

bootstrapApplication(AppComponent, {
  providers: [
    provideStore<{ counter: number }, CounterAction>({
      counter: counterReducer, // key:   reducer that manages this state
      // counter is the state property managed by this reducer.
    }),
  ], //ngrx store
});

//store's initial state
// {
//   counter: 0
// }
