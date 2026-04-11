import type { VNode } from "../types/vnode";
import { mount } from "./render";

/**
 * Compare nodes, update their props and childrens.
 * @param n1 
 * @param n2 
 */
export function patch(n1: VNode, n2: VNode) {
  const el = (n2.el = n1.el as HTMLElement);

  // If node are different replace them.
  if (n1.type !== n2.type) {
    const parent = el.parentElement;
    if(n1.onUnmounted) n1.onUnmounted();
    parent?.removeChild(el);
    mount(n2, parent as HTMLElement);
  } else {
    const oldProps = n1.props || {};
    const newProps = n2.props || {};

    // Remove old props and add new ones.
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

    const oldChildren = n1.children;
    const newChildren = n2.children;

    if (typeof newChildren[0] === "string") {
      if (newChildren[0] !== oldChildren[0]) {
        el.textContent = newChildren[0]; 
      }
    } else {
      newChildren.forEach((child, i) => {
        if (typeof child !== "string" && typeof oldChildren[i] !== "string") {
          patch(oldChildren[i] as VNode, child as VNode);
        }
      });
    }

    if(n2.onUpdated) n2.onUpdated();
  }
}