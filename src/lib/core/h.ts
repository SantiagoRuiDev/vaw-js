import type { VNode, VNodeChild, VNodeType } from "../types/vnode";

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
    const { onMounted, onUnmounted, onUpdated, ...otherProps } = props;

    return {
        type,
        props: otherProps || {},
        children: children.flat() as (VNode | string)[],
        onMounted,
        onUnmounted,
        onUpdated
    }
}