import { TEXT_NODE, type VNode } from "../types/vnode";

export function normalizeChild(child: any): VNode {
  if (typeof child === 'object' && child !== null && child.type) {
    return child;
  }
  return {
    type: TEXT_NODE,
    props: {},
    value: String(child),
    children: []
  };
}