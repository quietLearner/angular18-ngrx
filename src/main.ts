import { bootstrapApplication } from '@angular/platform-browser';

import { AppComponent } from './app/app.component';
import { provideStore } from '@ngrx/store';
import { counterReducer } from './app/store/counter.reducer';
import { provideEffects } from '@ngrx/effects';
import { CounterEffects } from './app/store/counter.effects';

bootstrapApplication(AppComponent, {
  providers: [
    provideStore({
      counter: counterReducer, // key:   reducer that manages this state
      // counter is the state property managed by this reducer.
    }),
    provideEffects([CounterEffects]),
  ], //ngrx store
});

//store's initial state
// {
//   counter: 0
// }
