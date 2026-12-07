import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-drag-cell.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniDragCellProps = CommonProps &
  Partial<{
    /**
     * 可拖拽排序的数据源，支持 v-model 双向绑定，内部会在拖拽结束后更新顺序
     */
    modelValue?: any[];
    /**
     * 网格列数。大于 0 时按网格排布，等于 0 时按一行流式排布
     *
     * 默认为 0
     */
    column?: number;
    /**
     * 是否显示拖拽到底部删除栏，开启后可将 item 拖入底部删除
     *
     * 默认为 false
     */
    showClose?: boolean;
    /**
     * 是否显示末尾的 append 插槽（非拖拽状态下）
     *
     * 默认为 true
     */
    showAppend?: boolean;
    /**
     * 是否启用拖拽手柄模式，仅点击 handle 插槽才能触发拖拽
     *
     * 默认为 false
     */
    handleMode?: boolean;
    /**
     * 触发 change 事件
     */
    onChange?: (value: any) => void;
  }>;
type _UniDragCell = DefineComponent<_UniDragCellProps>;
/** UniDragCell 实例 */
type _UniDragCellInstance = InstanceType<_UniDragCell>;

export type {
  _UniDragCell as UniDragCell,
  _UniDragCellInstance as UniDragCellInstance,
  _UniDragCellProps as UniDragCellProps,
};

declare global {
  namespace UniHelper {
    /** UniDragCell 属性 */
    export type UniDragCellProps = _UniDragCellProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-drag-cell.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniDragCell = _UniDragCell;
    /** UniDragCell 实例 */
    export type UniDragCellInstance = _UniDragCellInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-drag-cell.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-drag-cell": _UniDragCell;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-drag-cell.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-drag-cell": _UniDragCellProps;
    }
  }
}
