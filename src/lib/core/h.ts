import type { VNode, VNodeChild, VNodeType } from "../types/vnode";
import { normalizeChild } from "./normalize";

/**
 * Create a virtual node object
 * @param type - String or function
 * @param props - Classes or events
 * @param children
 * @returns 
 */

export function h(
    type: VNodeType,
    props: any = {},
    ...children: VNodeChild[]
): VNode {
    const { onMounted, onUnmounted, onUpdated, onBeforeMount, onBeforeUnmount, ...otherProps } = props;

    return {
        type,
        props: otherProps || {},
        children: children.flat().filter(c => c !== null && c !== false).map(normalizeChild),
        onMounted,
        onUnmounted,
        onUpdated,
        onBeforeMount,
        onBeforeUnmount
    }
}