// provideStore({
//   counter: counterReducer, // key: reducer that manages this state
// counter is the state property managed by this reducer.

import { createSelector } from '@ngrx/store';

// }),
export const selectCount = (state: { counter: number }) => state.counter;

export const selectDoubleCount = createSelector(
  selectCount,
  //state is the return value of selectCount
  (state: number) => state * 2,
);
