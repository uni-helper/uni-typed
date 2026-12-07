import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * waterflow组件的唯一合法子组件
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/flow-item.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _FlowItemProps = CommonProps &
  Partial<{
    /**
     * 对应flow-item的类型 waterflow 将对同类型条目进行复用，所以合理的类型拆分，可以很好地提升 waterflow 性能
     *
     * 默认为 0
     */
    type: number;
    itemKey: string | number;
    itemHeight: number;
  }>;

type _FlowItem = DefineComponent<_FlowItemProps>;

/** waterflow组件的唯一合法子组件实例 */
type _FlowItemInstance = InstanceType<_FlowItem>;

export type {
  _FlowItem as FlowItem,
  _FlowItemInstance as FlowItemInstance,
  _FlowItemProps as FlowItemProps,
};

declare global {
  namespace UniHelper {
    /** waterflow组件的唯一合法子组件属性 */
    export type FlowItemProps = _FlowItemProps;
    /**
     * waterflow组件的唯一合法子组件
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/flow-item.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type FlowItem = _FlowItem;
    /** waterflow组件的唯一合法子组件实例 */
    export type FlowItemInstance = _FlowItemInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * waterflow组件的唯一合法子组件
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/flow-item.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "flow-item": _FlowItem;
  }
}
