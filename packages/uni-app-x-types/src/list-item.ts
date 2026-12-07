import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * list-view组件的子组件。每个item是一行
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/list-item.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _ListItemProps = CommonProps &
  Partial<{
    /**
     * 对应list-item的类型 list-view 将对同类型条目进行复用，所以合理的类型拆分，可以很好地提升 list-view 性能
     *
     * 默认为 0
     */
    type: number;
    itemKey: string | number;
    itemHeight: number;
  }>;

type _ListItem = DefineComponent<_ListItemProps>;

/** list-view组件的子组件。每个item是一行实例 */
type _ListItemInstance = InstanceType<_ListItem>;

export type {
  _ListItem as ListItem,
  _ListItemInstance as ListItemInstance,
  _ListItemProps as ListItemProps,
};

declare global {
  namespace UniHelper {
    /** list-view组件的子组件。每个item是一行属性 */
    export type ListItemProps = _ListItemProps;
    /**
     * list-view组件的子组件。每个item是一行
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/list-item.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type ListItem = _ListItem;
    /** list-view组件的子组件。每个item是一行实例 */
    export type ListItemInstance = _ListItemInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * list-view组件的子组件。每个item是一行
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/list-item.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "list-item": _ListItem;
  }
}
