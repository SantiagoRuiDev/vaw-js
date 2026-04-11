import type { SchedulerJob } from "../types/scheduler.interface";

const queue: Set<SchedulerJob> = new Set();
let isFlushing = false;
let isPending = false;

const resolvedPromise: Promise<void> = Promise.resolve();
let currentFlushPromise: Promise<void> | null = null;

// Execute a function after queued effects. Available for final users.
export function nextTick<T = void>(fn?: (this: T) => any): Promise<void> {
  const p = currentFlushPromise || resolvedPromise;
  return fn ? p.then(() => fn.call(undefined as any)) : p;
}

export function queueJob (job: SchedulerJob): void {
    if(!queue.has(job)){
        queue.add(job);
        queueFlush(); 
    }
}

export function queueFlush (): void {
    if(!isFlushing && !isPending) {
        isPending = true;
        currentFlushPromise = resolvedPromise.then(flushJobs);
    }
}

function flushJobs (): void {
    isPending = false;
    isFlushing = true;

    try {
        queue.forEach((q) => {
            q(); // Resolve queued job
        })
    } finally {
        isFlushing = false;
        queue.clear();
        currentFlushPromise = null;
    }
}