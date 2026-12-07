import type { StyleValue } from "vue";

/** 所有 uni-app-x 组件通用的公共属性 */
export type CommonProps = {
  /** 组件的唯一标识 */
  id?: string;
  /** 组件的内联样式 */
  style?: StyleValue;
  /** 组件的样式类 */
  class?: any;
  /** 组件的引用 */
  ref?: any;
} & {
  /** 自定义属性，值可以是任意类型 */
  [key: `data-${string}`]: any;
  /** App-Android 平台专有属性 */
  [key: `android-${string}`]: any;
};

/** 所有 uni-app-x 事件的基础类型 */
export interface UniEvent {
  /** 事件类型 */
  type: string;
  /** 事件生成时的时间戳 */
  timeStamp: number;
  /** 触发事件的源节点 */
  target?: any;
  /** 事件绑定的当前节点 */
  currentTarget?: any;
  /** 额外信息 */
  detail?: any;
  /** 阻止事件冒泡 */
  stopPropagation: () => void;
  /** 阻止默认行为 */
  preventDefault: () => void;
  [key: string]: any;
}

/** 带 detail 的 uni-app-x 事件 */
export interface UniCustomEvent<Detail> extends UniEvent {
  /** 额外信息 */
  detail: Detail;
}

/** uni-app-x 触摸点信息 */
export interface UniTouch {
  identifier: number;
  pageX: number;
  pageY: number;
  clientX: number;
  clientY: number;
}

/** uni-app-x 触摸事件 */
export interface UniTouchEvent extends UniCustomEvent<any> {
  touches: UniTouch[];
  changedTouches: UniTouch[];
}
