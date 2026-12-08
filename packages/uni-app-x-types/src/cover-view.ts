import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 覆盖在原生组件之上的文本视图，可覆盖的原生组件包括map、video、canvas、camera，只支持嵌套cover-view、cover-image
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/cover-view.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _CoverViewProps = CommonProps &
  Partial<{
    /**
     * (number/string) 设置顶部滚动偏移量，仅在设置了 overflow-y: scroll 成为滚动元素后生效。
     */
    scrollTop: number | string;
  }>;

type _CoverView = DefineComponent<_CoverViewProps>;

/** 覆盖在原生组件之上的文本视图，可覆盖的原生组件包括map、video、canvas、camera，只支持嵌套cover-view、cover-image实例 */
type _CoverViewInstance = InstanceType<_CoverView>;

export type {
  _CoverView as CoverView,
  _CoverViewInstance as CoverViewInstance,
  _CoverViewProps as CoverViewProps,
};

declare global {
  namespace UniHelper {
    /** 覆盖在原生组件之上的文本视图，可覆盖的原生组件包括map、video、canvas、camera，只支持嵌套cover-view、cover-image属性 */
    export type CoverViewProps = _CoverViewProps;
    /**
     * 覆盖在原生组件之上的文本视图，可覆盖的原生组件包括map、video、canvas、camera，只支持嵌套cover-view、cover-image
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/cover-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type CoverView = _CoverView;
    /** 覆盖在原生组件之上的文本视图，可覆盖的原生组件包括map、video、canvas、camera，只支持嵌套cover-view、cover-image实例 */
    export type CoverViewInstance = _CoverViewInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 覆盖在原生组件之上的文本视图，可覆盖的原生组件包括map、video、canvas、camera，只支持嵌套cover-view、cover-image
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/cover-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "cover-view": _CoverView;
  }
}
