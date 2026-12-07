import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 自定义原生View组件
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/native-view.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _NativeViewProps = CommonProps;

type _NativeView = DefineComponent<_NativeViewProps>;

/** 自定义原生View组件实例 */
type _NativeViewInstance = InstanceType<_NativeView>;

export type {
  _NativeView as NativeView,
  _NativeViewInstance as NativeViewInstance,
  _NativeViewProps as NativeViewProps,
};

declare global {
  namespace UniHelper {
    /** 自定义原生View组件属性 */
    export type NativeViewProps = _NativeViewProps;
    /**
     * 自定义原生View组件
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/native-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type NativeView = _NativeView;
    /** 自定义原生View组件实例 */
    export type NativeViewInstance = _NativeViewInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 自定义原生View组件
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/native-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "native-view": _NativeView;
  }
}
