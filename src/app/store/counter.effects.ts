//save to localstorage when increment or decrement
//in main.ts register effect provideEffects(CounterEffects),

import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { CounterActions } from './action-types';
import { selectCount } from './counter.selectors';
import { map, tap, withLatestFrom } from 'rxjs';

@Injectable()
export class CounterEffects {
  // Write the count to localStorage, dont emit action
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

  // Read localStorage and emit a set action
  // reducer on(CounterActions.set, (state, action) => action.val) runs automatically after NgRx dispatches the action returned by loadCount
  loadCount = createEffect(
    () =>
      this.actions$.pipe(
        ofType(CounterActions.init),

        // map() return set action,
        map(() => {
          const storedCounter = Number(localStorage.getItem('count') ?? '0');
          return CounterActions.set({
            val: Number.isFinite(storedCounter) ? storedCounter : 0,
          });
        }),

        // The manual-dispatch alternative below requires { dispatch: false }.
        // tap((action) => {
        //   console.log(action);
        //   this.store.dispatch(
        //     CounterActions.set({
        //       val: Number(localStorage.getItem('count') ?? '0'),
        //     }),
        //   );
        // }),
      ),
    { dispatch: true }, //default
  );

  // AppComponent dispatches init()
  //           ↓
  // loadCount receives init
  //           ↓
  // Reads the count from localStorage
  //           ↓
  // Returns set({ val: 10 })
  //           ↓
  // NgRx dispatches set automatically (dispatch: true)
  //           ↓
  // Reducer handles set and returns 10
  //           ↓
  // Store updates counter to 10
  //           ↓
  // Your count$ observable emits 10 and the UI updates

  constructor(
    private actions$: Actions,
    private store: Store<{ counter: number }>,
  ) {}
}
