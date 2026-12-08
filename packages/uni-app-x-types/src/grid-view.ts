import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/grid-view.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _GridViewProps = CommonProps &
  Partial<{
    /**
     * 布局方式。
     *
     * aligned 每行高度由同一行中最大高度子节点决定。
     *
     * masonry 瀑布流，根据子元素高度自动布局。
     */
    type: "aligned" | "masonry";
    /**
     * 交叉轴元素数量。
     */
    crossAxisCount: number;
    /**
     * 交叉轴元素最大范围。
     */
    maxCrossAxisExtent: number;
    /**
     * 主轴方向间隔。
     */
    mainAxisGap: number;
    /**
     * 交叉轴方向间隔。
     */
    crossAxisGap: number;
    /**
     * 长度为 4 的数组，按 top、right、bottom、left 顺序指定内边距。
     */
    padding: number[];
  }>;

type _GridView = DefineComponent<_GridViewProps>;

/** GridView 实例 */
type _GridViewInstance = InstanceType<_GridView>;

export type {
  _GridView as GridView,
  _GridViewInstance as GridViewInstance,
  _GridViewProps as GridViewProps,
};

declare global {
  namespace UniHelper {
    /** GridView 属性 */
    export type GridViewProps = _GridViewProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/grid-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type GridView = _GridView;
    /** GridView 实例 */
    export type GridViewInstance = _GridViewInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/grid-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "grid-view": _GridView;
  }
}
