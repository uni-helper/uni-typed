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
