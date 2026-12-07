import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 仅可放置于 picker-view 中，其子节点未继承 picker-view 的选中框的高度，需要自己设置高度并居中
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/picker-view-column.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _PickerViewColumnProps = CommonProps;

type _PickerViewColumn = DefineComponent<_PickerViewColumnProps>;

/** 仅可放置于 picker-view 中，其子节点未继承 picker-view 的选中框的高度，需要自己设置高度并居中实例 */
type _PickerViewColumnInstance = InstanceType<_PickerViewColumn>;

export type {
  _PickerViewColumn as PickerViewColumn,
  _PickerViewColumnInstance as PickerViewColumnInstance,
  _PickerViewColumnProps as PickerViewColumnProps,
};

declare global {
  namespace UniHelper {
    /** 仅可放置于 picker-view 中，其子节点未继承 picker-view 的选中框的高度，需要自己设置高度并居中属性 */
    export type PickerViewColumnProps = _PickerViewColumnProps;
    /**
     * 仅可放置于 picker-view 中，其子节点未继承 picker-view 的选中框的高度，需要自己设置高度并居中
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/picker-view-column.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type PickerViewColumn = _PickerViewColumn;
    /** 仅可放置于 picker-view 中，其子节点未继承 picker-view 的选中框的高度，需要自己设置高度并居中实例 */
    export type PickerViewColumnInstance = _PickerViewColumnInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 仅可放置于 picker-view 中，其子节点未继承 picker-view 的选中框的高度，需要自己设置高度并居中
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/picker-view-column.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "picker-view-column": _PickerViewColumn;
  }
}
