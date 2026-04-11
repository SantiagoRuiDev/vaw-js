export type VNodeType = string | Function;

export interface VNode {
    type: VNodeType;
    props: any;
    children: (VNode | string)[];
    el?: HTMLElement;
    componentInstance?: any;
    onMounted?: () => void;
    onUnmounted?: () => void;
    onUpdated?: () => void;
}

export type VNodeChild = VNode | string | number | boolean | null | undefined;