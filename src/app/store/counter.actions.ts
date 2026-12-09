import { Action, createAction, props } from '@ngrx/store';

// step 2, reducer listen to actions
/*
 *
 *how action link to reducer?

 component dispatch action

 in counter-controls.component.ts
this.store.dispatch(increment({ val: 2 }));
send object 
{ type: '[Counter] Increment', val: 2 }

 *
 */
export const increment = createAction(
  '[Counter] Increment',
  props<{ val: number }>(),
);

// export const decrement = createAction(
//   '[Counter] Decrement',
//   props<{ val: number }>(),
// );

export const DECREMENT = '[Counter] Decrement';

export class DecrementAction implements Action {
  readonly type = DECREMENT;
  constructor(public value: number) {}
}

export type CounterAction = ReturnType<typeof increment> | DecrementAction;
