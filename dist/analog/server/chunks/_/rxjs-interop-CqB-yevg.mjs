import { i as inject, a9 as DestroyRef, s as signal, c as computed, Z as RuntimeError } from '../virtual/_virtual_ANALOG_SSR_RENDERER.mjs';

function toSignal(source, options) {
  const cleanupRef = inject(DestroyRef);
  const equal = makeToSignalEqual(void 0 );
  let state;
  {
    state = signal({
      kind: 1,
      value: void 0 
    }, {
      equal
    });
  }
  let destroyUnregisterFn;
  const sub = source.subscribe({
    next: (value) => state.set({
      kind: 1,
      value
    }),
    error: (error) => {
      state.set({
        kind: 2,
        error
      });
      destroyUnregisterFn == null ? void 0 : destroyUnregisterFn();
    },
    complete: () => {
      destroyUnregisterFn == null ? void 0 : destroyUnregisterFn();
    }
    // Completion of the Observable is meaningless to the signal. Signals don't have a concept of
    // "complete".
  });
  destroyUnregisterFn = cleanupRef == null ? void 0 : cleanupRef.onDestroy(sub.unsubscribe.bind(sub));
  return computed(() => {
    const current = state();
    switch (current.kind) {
      case 1:
        return current.value;
      case 2:
        throw current.error;
      case 0:
        throw new RuntimeError(601, false);
    }
  }, {
    equal: void 0 
  });
}
function makeToSignalEqual(userEquality = Object.is) {
  return (a, b) => a.kind === 1 && b.kind === 1 && userEquality(a.value, b.value);
}

export { toSignal as t };
//# sourceMappingURL=rxjs-interop-CqB-yevg.mjs.map
