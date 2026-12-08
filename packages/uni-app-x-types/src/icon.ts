import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 图标
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/icon.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _IconProps = CommonProps &
  Partial<{
    /**
     * icon的类型，有效值：success, success_no_circle, info, warn, waiting, cancel, download, search, clear。
     */
    type:
      | "success"
      | "success_no_circle"
      | "info"
      | "warn"
      | "waiting"
      | "cancel"
      | "download"
      | "search"
      | "clear";
    /**
     * icon的大小，单位px。
     */
    size: number;
    /**
     * icon的颜色，同css的color。
     */
    color: string;
  }>;

type _Icon = DefineComponent<_IconProps>;

/** 图标实例 */
type _IconInstance = InstanceType<_Icon>;

export type {
  _Icon as Icon,
  _IconInstance as IconInstance,
  _IconProps as IconProps,
};

declare global {
  namespace UniHelper {
    /** 图标属性 */
    export type IconProps = _IconProps;
    /**
     * 图标
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/icon.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Icon = _Icon;
    /** 图标实例 */
    export type IconInstance = _IconInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 图标
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/icon.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    icon: _Icon;
  }
}
