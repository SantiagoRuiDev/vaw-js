export type Effect = () => void;

// Global variable
export let activeEffect: Effect | null = null;

export function setActiveEffect (effect: Effect | null) {
  activeEffect = effect;
}