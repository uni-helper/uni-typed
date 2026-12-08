import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 共享元素
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/share-element.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _ShareElementProps = CommonProps &
  Partial<{
    /**
     * 映射标记，页面内唯一
     */
    shareKey: string;
    /**
     * css缓动函数
     *
     * 默认为 "ease-out"
     */
    easingFunction:
      | "ease"
      | "ease-out"
      | "ease-in"
      | "ease-in-out"
      | "linear"
      | "cubic-bezier";
    /**
     * 指定 push 阶段的飞跃物
     *
     * 默认为 "to"
     */
    shuttleOnPush: "from" | "to";
    /**
     * 指定 pop 阶段的飞跃物
     *
     * 默认为 "to"
     */
    shuttleOnPop: "from" | "to";
    /**
     * 手势返回时是否进行动画
     *
     * 默认为 false
     */
    transitionOnGesture: boolean;
    /**
     * 映射标记，页面内唯一。与 shareKey 含义相同。
     */
    key: string;
    /**
     * 是否进行动画。
     */
    transform: boolean;
    /**
     * 动画时长，单位毫秒。
     */
    duration: number;
  }>;

type _ShareElement = DefineComponent<_ShareElementProps>;

/** 共享元素实例 */
type _ShareElementInstance = InstanceType<_ShareElement>;

export type {
  _ShareElement as ShareElement,
  _ShareElementInstance as ShareElementInstance,
  _ShareElementProps as ShareElementProps,
};

declare global {
  namespace UniHelper {
    /** 共享元素属性 */
    export type ShareElementProps = _ShareElementProps;
    /**
     * 共享元素
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/share-element.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type ShareElement = _ShareElement;
    /** 共享元素实例 */
    export type ShareElementInstance = _ShareElementInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 共享元素
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/share-element.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "share-element": _ShareElement;
  }
}
