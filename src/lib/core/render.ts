import { TEXT_NODE, type VNode } from "../types/vnode";

export function mount(vnode: VNode, container: HTMLElement) {
  if (vnode.type === TEXT_NODE) {
    if (vnode.value !== undefined) {
      const textNode = document.createTextNode(vnode.value.toString());
      container.appendChild(textNode);
      vnode.el = textNode as any;
      return textNode;
    }
  }

  const el = document.createElement(vnode.type as string);
  vnode.el = el;

  // Set the properties.
  for (const key in vnode.props) {
    if (key.startsWith("on")) {
      // Events
      el.addEventListener(key.slice(2).toLowerCase(), vnode.props[key]);
    } else {
      // HTML attributes
      el.setAttribute(key, vnode.props[key]);
    }
  }

  // Recursive childrens render.
  vnode.children.forEach((child) => mount(child, el));
  container.appendChild(el);

  // If virtual node has onMounted task setted, execute it.
  if (vnode.onMounted) vnode.onMounted();
}


export function unmount (vnode: VNode, isRoot = true) {
  if(vnode.onUnmounted) vnode.onUnmounted();

  if(vnode.children.length > 0) {
    for(const child of vnode.children) {
      unmount(child, false);
    }
  }

  // Remove tree if we are removing from a root node
  if(isRoot && vnode.el) {
    const parent = vnode.el.parentElement;
    if(parent) {
      parent.removeChild(vnode.el);
    }
  }

  vnode.el = undefined;
}