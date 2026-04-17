/**
 * VAW - Virtual Atomic Web
 * * A high-performance, lightweight reactive framework 
 * powered by Virtual DOM and Proxy-based reactivity.
 * * @author Santiago Rui
 * @license MIT
 */

import { reactive } from "./reactivity/reactive";
import { watch } from "./reactivity/watch";
import { h } from "./core/h";
import { patch } from "./core/patch";
import { mount } from "./core/render";
import { nextTick } from "./core/scheduler";
import { createApp } from "./reactivity/app";
import type { Component } from "./types/component";
import type { VNode } from "./types/vnode";

export {
    reactive,
    createApp,
    h,
    patch,
    mount,
    nextTick,
    watch,
    type VNode,
    type Component
}