import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/keyboard-accessory.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _KeyboardAccessoryProps = CommonProps;

type _KeyboardAccessory = DefineComponent<_KeyboardAccessoryProps>;

/** KeyboardAccessory 实例 */
type _KeyboardAccessoryInstance = InstanceType<_KeyboardAccessory>;

export type {
  _KeyboardAccessory as KeyboardAccessory,
  _KeyboardAccessoryInstance as KeyboardAccessoryInstance,
  _KeyboardAccessoryProps as KeyboardAccessoryProps,
};

declare global {
  namespace UniHelper {
    /** KeyboardAccessory 属性 */
    export type KeyboardAccessoryProps = _KeyboardAccessoryProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/keyboard-accessory.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type KeyboardAccessory = _KeyboardAccessory;
    /** KeyboardAccessory 实例 */
    export type KeyboardAccessoryInstance = _KeyboardAccessoryInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/keyboard-accessory.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "keyboard-accessory": _KeyboardAccessory;
  }
}
