export const TEXT_NODE = Symbol('TEXT_NODE');

export type VNodeType = string | Function | typeof TEXT_NODE | symbol;

export interface VNode {
    type: VNodeType;
    props: any;
    value?: string | number;
    children: VNode[];
    el?: HTMLElement;
    oldTree?: VNode;
    componentInstance?: any;
    onMounted?: () => void;
    onUnmounted?: () => void;
    onUpdated?: () => void;
    onBeforeMount?: () => void;
    onBeforeUnmount?: () => void;
}

export type VNodeChild = VNode | string | number | boolean | null | undefined;