import { mount, patch } from "..";
import type { VNode } from "../types/vnode";
import { setActiveEffect } from "./effect";

/**
 * Initialize the virtual DOM and renderize the virtual nodes
 * @param rootComponent
 * @param container - Root container, usually a div with #app tag.
 */
export function createApp(rootComponent: () => VNode, container: HTMLElement) {
  let oldVNode: VNode | null = null;

  const componentEffect = () => {
    try {
      setActiveEffect(componentEffect);
      const newVNode = rootComponent();
      if (!oldVNode) {
        mount(newVNode, container);
      } else {
        patch(oldVNode, newVNode);
      }
      oldVNode = newVNode;
    } finally {
      setActiveEffect(null);
    }
  };

  setActiveEffect(componentEffect);

  componentEffect();
}