// first step, create reducer

import { createReducer, on } from '@ngrx/store';
import { CounterActions } from './action-types';

const initialState = 0;

export const counterReducer = createReducer(
  initialState,
  on(CounterActions.increment, (state, action) => state + action.val),
  on(CounterActions.decrement, (state, action) => state - action.val),
);

//old way to create reducer
// export function counterReducer(state = initialState) {
//   return state;
// }
