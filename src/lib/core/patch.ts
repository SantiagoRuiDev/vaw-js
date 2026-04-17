import { TEXT_NODE, type VNode } from "../types/vnode";
import { mount, unmount } from "./render";

/**
 * Compare nodes, update their props and childrens.
 * @param n1
 * @param n2
 */
export function patch(n1: VNode, n2: VNode) {
  if (typeof n2.type === "function") {
    n2.el = n1.el;

    if (n1.type !== n2.type) {
      const parent = (n1.el as HTMLElement).parentElement;
      unmount(n1);
      mount(n2, parent!);
    } else {
      const nextTree = (n2.type as Function)(n2.props); // Cast and execute the component
      patch(n1.oldTree!, nextTree);
      n2.oldTree = nextTree;
      n2.el = nextTree.el;
    }
    return;
  }

  const el = (n2.el = n1.el as HTMLElement);

  // If node are different replace them.
  if (n1.type !== n2.type) {
    const parent = el.parentElement;
    // Prevent error avoding DOM removal via try-catch
    try {
      if (n1.onBeforeUnmount) n1.onBeforeUnmount();
    } catch (ex) {
      console.error("Error during onBeforeUnmount: " + ex);
    }
    parent?.removeChild(el);
    try {
      if (n1.onUnmounted) n1.onUnmounted();
    } catch (ex) {
      console.error("Error during unUnmounted: " + ex);
    }
    mount(n2, parent as HTMLElement);
  } else {
    const type = (n2.type = n1.type);
    if (type === TEXT_NODE) {
      if (n2.value && n2.value !== n1.value) {
        el.nodeValue = n2.value.toString();
      }
      return;
    }

    const oldProps = n1.props || {};
    const newProps = n2.props || {};

    // Set new props
    for (const key in newProps) {
      if (newProps[key] !== oldProps[key]) {
        if (key.startsWith("on")) {
          const eventName = key.slice(2).toLowerCase();
          el.removeEventListener(eventName, oldProps[key]);
          el.addEventListener(eventName, newProps[key]);
        } else {
          el.setAttribute(key, newProps[key]);
        }
      }
    }

    // Remove old props
    for (const key in oldProps) {
      if (oldProps[key] !== newProps[key]) {
        if (key.startsWith("on")) {
          const eventname = key.slice(2).toLowerCase();
          el.removeEventListener(eventname, oldProps[key]);
        } else {
          el.removeAttribute(key);
        }
      }
    }

    const oldChildren = n1.children;
    const newChildren = n2.children;

    const minLength = Math.min(oldChildren.length, newChildren.length);

    // Patch childrens until minLength
    for (let i = 0; i < minLength; i++) {
      patch(oldChildren[i], newChildren[i]);
    }

    if (newChildren.length > oldChildren.length) {
      // If new childrens new to be mounted
      for (const child of newChildren.slice(minLength)) {
        mount(child, el);
      }
    } else if (newChildren.length < oldChildren.length) {
      // If childrens have been removed unmount them
      for (const child of oldChildren.slice(minLength)) {
        unmount(child);
      }
    }

    if (n2.onUpdated) n2.onUpdated();
  }
}