import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-index-bar.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniIndexBarProps = CommonProps &
  Partial<{
    /**
     * 索引字符列表，使用换行符 \n 分隔，每行作为一个索引项
     *
     * 默认为 "A\nB\nC\nD\nE\nF\nG\nH\nI\nJ\nK\nL\nM\nN\nO\nP\nQ\nR\nS\nT\nU\nV\nW\nX\nY\nZ"
     */
    indexs?: string;
    /**
     * 指示器容器的自定义样式类，触摸时显示当前索引的气泡
     *
     * 默认为 ""
     */
    indicatorViewClass?: any;
    /**
     * 指示器内文字的自定义样式类
     *
     * 默认为 ""
     */
    indicatorTextClass?: any;
    /**
     * 触发 select 事件
     */
    onSelect?: (index: string) => void;
  }>;
type _UniIndexBar = DefineComponent<_UniIndexBarProps>;
/** UniIndexBar 实例 */
type _UniIndexBarInstance = InstanceType<_UniIndexBar>;

export type {
  _UniIndexBar as UniIndexBar,
  _UniIndexBarInstance as UniIndexBarInstance,
  _UniIndexBarProps as UniIndexBarProps,
};

declare global {
  namespace UniHelper {
    /** UniIndexBar 属性 */
    export type UniIndexBarProps = _UniIndexBarProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-index-bar.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniIndexBar = _UniIndexBar;
    /** UniIndexBar 实例 */
    export type UniIndexBarInstance = _UniIndexBarInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-index-bar.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-index-bar": _UniIndexBar;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-index-bar.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-index-bar": _UniIndexBarProps;
    }
  }
}
