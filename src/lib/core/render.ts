import type { VNode } from "../types/vnode";

export function mount (vnode: VNode | string, container: HTMLElement) {
    if (typeof vnode === 'string') {
        const el = document.createTextNode(vnode);
        container.appendChild(el);
        return el; 
    }

    const el = document.createElement(vnode.type as string);
    vnode.el = el;

    // Set the properties.
    for (const key in vnode.props) {
        if (key.startsWith('on')) { // Events
            el.addEventListener(key.slice(2).toLowerCase(), vnode.props[key]);
        } else { // HTML attributes
            el.setAttribute(key, vnode.props[key]);
        }
    }

    // Recursive childrens render.
    vnode.children.forEach(child => mount(child, el));
    container.appendChild(el);

    // If virtual node has onMounted task setted, execute it.
    if(vnode.onMounted) vnode.onMounted();
}