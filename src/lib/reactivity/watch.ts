import { setActiveEffect } from "./effect";

type WatchSource<T = any> = () => T;
type WatchCallback<T = any> = (val: T, oldVal: T) => void;

export function watch<T = any>(source: WatchSource<T>, cb: WatchCallback<T>) {
  let getter: () => T;

  if (typeof source === "function") {
    getter = source as () => T;
  } else {
    getter = () => source as any;
  }

  let oldValue: T;
  let newValue: T;

  // This effect will be executed 
  const job = () => {
    setActiveEffect(null);
    newValue = getter();
    if (newValue !== oldValue) {
      cb(newValue, oldValue);
      oldValue = newValue;
    }
  };

  setActiveEffect(job);

  // Call the proxy and track the object. (Inject active effect)
  oldValue = getter();

  setActiveEffect(null);
}
