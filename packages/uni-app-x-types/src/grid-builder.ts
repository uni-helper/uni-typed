import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/grid-builder.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _GridBuilderProps = CommonProps &
  Partial<{
    /**
     * 长度为 4 的数组，按 top、right、bottom、left 顺序指定内边距。
     */
    padding: number[];
    /**
     * 需要用于渲染的列表。
     */
    list: any[];
    /**
     * 完整列表的长度，如果不传则取 list 的长度作为其值。
     */
    childCount: number;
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
  }>;

type _GridBuilder = DefineComponent<_GridBuilderProps>;

/** GridBuilder 实例 */
type _GridBuilderInstance = InstanceType<_GridBuilder>;

export type {
  _GridBuilder as GridBuilder,
  _GridBuilderInstance as GridBuilderInstance,
  _GridBuilderProps as GridBuilderProps,
};

declare global {
  namespace UniHelper {
    /** GridBuilder 属性 */
    export type GridBuilderProps = _GridBuilderProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/grid-builder.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type GridBuilder = _GridBuilder;
    /** GridBuilder 实例 */
    export type GridBuilderInstance = _GridBuilderInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/grid-builder.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "grid-builder": _GridBuilder;
  }
}
