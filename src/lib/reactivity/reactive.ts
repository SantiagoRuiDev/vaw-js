import { queueJob } from "../core/scheduler";
import { activeEffect, type Effect } from "./effect";

const targetMap = new WeakMap<object, Map<string | symbol, Set<Effect>>>();

export function track (target: object, key: string | symbol) {
  if(!activeEffect) return;

  let depsMap = targetMap.get(target);
  if(!depsMap) {
    depsMap = new Map();
    targetMap.set(target, depsMap);
  }

  if(depsMap){
    let dep = depsMap.get(key);
    if(!dep) {
      depsMap.set(key, (dep = new Set()));
    }

    dep.add(activeEffect);
  }
}

export function trigger (target: object, key: string | symbol) {
  const depsMap = targetMap.get(target);
  if(!depsMap) return;

  const dep = depsMap.get(key);
  if(dep) {
    // If this key has any related events handle them via Scheduler.
    dep.forEach((ef) => queueJob(ef));
  }
}

/**
 * Create an reactive to changes object based in an original Object.
 * @param target - Base object
 * @returns Reactive Proxy
 */
export function reactive <T extends object> (target: T): T {
    return new Proxy (target, {
        get(obj, key, receiver) {
            const result = Reflect.get(obj, key, receiver);
            track(obj, key);
            return result;
        },
        set(obj, key, value, receiver) {
            const oldValue = obj[key as keyof T];
            const result = Reflect.set(obj, key, value, receiver);

            // Only re-render if value has truly changed
            if(result && oldValue !== value) {
              trigger(obj, key); // Trigger events object-related
            }

            return result;
        }
    })
}
