// first step, create reducer
/*
in main.ts

we link reducer with store
    provideStore({
      counter: counterReducer, // key:   reducer that manages this state
    }),
*/

import { createReducer, on } from '@ngrx/store';
import { CounterActions } from './action-types';

const initialState = 0;

export const counterReducer = createReducer(
  initialState,
  on(CounterActions.increment, (state, action) => state + action.val),
  on(CounterActions.decrement, (state, action) => state - action.val),
  on(CounterActions.set, (state, action) => action.val),
);

//old way to create reducer
// export function counterReducer(
//   state = initialState,
//   action: CounterAction | Action,
// ) {
//   if (action.type === CounterActions.increment.type) {
//     return state + (action as ReturnType<typeof CounterActions.increment>).val;
//   } else if (action.type === CounterActions.DECREMENT) {
//     return state - (action as CounterActions.DecrementAction).value;
//   }
//   return state;
// }
