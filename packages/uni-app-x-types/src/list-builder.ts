import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/list-builder.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _ListBuilderProps = CommonProps &
  Partial<{
    /**
     * 长度为 4 的数组，按 top、right、bottom、left 顺序指定内边距。
     */
    padding: number[];
    /**
     * 类型，默认为定高模式。
     *
     * static 定高模式，所有列表项等高，需要传入 child-height。
     *
     * dynamic 不定高模式。
     */
    type: "static" | "dynamic";
    /**
     * 需要用于渲染的列表。
     */
    list: any[];
    /**
     * 完整列表的长度，如果不传则取 list 的长度作为其值。
     */
    childCount: number;
    /**
     * 列表项的高度，当 type 为 static 时必须传入。
     */
    childHeight: number;
  }>;

type _ListBuilder = DefineComponent<_ListBuilderProps>;

/** ListBuilder 实例 */
type _ListBuilderInstance = InstanceType<_ListBuilder>;

export type {
  _ListBuilder as ListBuilder,
  _ListBuilderInstance as ListBuilderInstance,
  _ListBuilderProps as ListBuilderProps,
};

declare global {
  namespace UniHelper {
    /** ListBuilder 属性 */
    export type ListBuilderProps = _ListBuilderProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/list-builder.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type ListBuilder = _ListBuilder;
    /** ListBuilder 实例 */
    export type ListBuilderInstance = _ListBuilderInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/list-builder.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "list-builder": _ListBuilder;
  }
}
