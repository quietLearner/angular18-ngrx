import { createAction, props } from '@ngrx/store';

// step 2, reducer listen to actions
export const increment = createAction(
  '[Counter] Increment',
  props<{ val: number }>(),
);

export const decrement = createAction(
  '[Counter] Decrement',
  props<{ val: number }>(),
);
