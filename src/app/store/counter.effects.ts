//save to localstorage when increment or decrement
//in main.ts register effect provideEffects(CounterEffects),

import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { CounterActions } from './action-types';
import { selectCount } from './counter.selectors';
import { tap, withLatestFrom } from 'rxjs';

@Injectable()
export class CounterEffects {
  saveCount = createEffect(
    () =>
      this.actions$.pipe(
        ofType(CounterActions.increment, CounterActions.decrement), // 1. Keep only increment/decrement actions

        // withLatestFrom combines them into an array:[action, count]
        // 2. Pair each action with the current count
        withLatestFrom(this.store.select(selectCount)),

        tap(([action, count]) => {
          console.log(action);
          localStorage.setItem('count', String(count));
        }),
      ),
    { dispatch: false }, // this effect does its work without sending another action to the Store
  );

  constructor(
    private actions$: Actions,
    private store: Store<{ counter: number }>,
  ) {}
}
