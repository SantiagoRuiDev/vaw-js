import { TEXT_NODE, type VNode } from "../types/vnode";
import { HTMLDataFieldType, HTMLInputType } from "../types/datafield";

const BOOLEAN_INPUTS = new Set([HTMLInputType.Checkbox, HTMLInputType.Radio]);

const CHANGE_EVENT_INPUTS = new Set([
  HTMLInputType.Checkbox,
  HTMLInputType.Radio,
  HTMLInputType.Date,
  HTMLInputType.File,
  HTMLInputType.Color,
]);

export function mount(vnode: VNode, container: HTMLElement) {
  // Execute before load it into the real DOM
  if (vnode.onBeforeMount) vnode.onBeforeMount();

  if (vnode.type === TEXT_NODE || typeof vnode.type === 'symbol') {
    const textValue = vnode.value?.toString() ?? "";
    const textNode = document.createTextNode(textValue);
    vnode.el = textNode as any;
    container.appendChild(textNode);
    return;
  }

  // function type means it is a component.
  if (typeof vnode.type === "function") {
    const subTree = (vnode.type as Function)(vnode.props); // Cast and execute the component
    vnode.oldTree = subTree;
    mount(subTree, container); // Recursive call
    vnode.el = subTree.el;
    if (vnode.onMounted) vnode.onMounted();
    return;
  }

  const el = document.createElement(vnode.type as string);
  vnode.el = el;

  // Set the properties.
  for (const [key, value] of Object.entries(vnode.props)) {
    // Data binding
    if (
      key === "model" &&
      Object.values(HTMLDataFieldType).includes(vnode.type as HTMLDataFieldType)
    ) {
      const [obj, prop] = value as any;
      if (vnode.type === HTMLDataFieldType.Input) {
        mountInputElement(
          el as HTMLInputElement,
          vnode.props["type"],
          obj,
          prop,
        );
      } else {
        mountDataHandlerElement(el, obj, prop);
      }
    } else if (key.startsWith("on")) {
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

export function unmount(vnode: VNode, isRoot = true) {
  if (vnode.onUnmounted) vnode.onUnmounted();

  if (vnode.oldTree) {
    unmount(vnode.oldTree, false); // If it is a component, recursive call
  }

  if (vnode.children.length > 0) {
    for (const child of vnode.children) {
      unmount(child, false);
    }
  }

  // Remove tree if we are removing from a root node
  if (isRoot && vnode.el) {
    const parent = vnode.el.parentElement;
    if (parent) {
      parent.removeChild(vnode.el);
    }
  }

  vnode.el = undefined;
}

function mountInputElement(
  el: HTMLInputElement,
  type: string | null,
  state: any,
  key: string,
) {
  const inputType =
    Object.values(HTMLInputType).find((it) => it === type) ||
    HTMLInputType.Text;
  // Default input type is text.
  const isBinary = BOOLEAN_INPUTS.has(inputType);
  const propToUpdate = isBinary ? "checked" : "value";
  // Set the most optimal event possible.
  const event = CHANGE_EVENT_INPUTS.has(inputType) ? "change" : "input";
  propToUpdate === "checked"
    ? (el.checked = state[key])
    : (el.value = state[key]);
  el.addEventListener(event, (e) => {
    state[key] = (e.target as HTMLInputElement)[propToUpdate];
  });
}

function mountDataHandlerElement(el: HTMLElement, state: any, key: string) {
  // Set the most optimal event possible.
  const event = HTMLDataFieldType.Select ? "change" : "input";
  const target = el as HTMLSelectElement | HTMLTextAreaElement;

  target.value = state[key];
  el.addEventListener(event, (e) => {
    const eventTarget = e.target as HTMLSelectElement | HTMLTextAreaElement;
    // TODO: Handle "multiple" attribute if select element.
    state[key] = eventTarget.value;
  });
}
