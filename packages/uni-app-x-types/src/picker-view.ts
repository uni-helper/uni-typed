import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 嵌入页面的滚动选择器
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/picker-view.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _PickerViewProps = CommonProps;

type _PickerView = DefineComponent<_PickerViewProps>;

/** 嵌入页面的滚动选择器实例 */
type _PickerViewInstance = InstanceType<_PickerView>;

export type {
  _PickerView as PickerView,
  _PickerViewInstance as PickerViewInstance,
  _PickerViewProps as PickerViewProps,
};

declare global {
  namespace UniHelper {
    /** 嵌入页面的滚动选择器属性 */
    export type PickerViewProps = _PickerViewProps;
    /**
     * 嵌入页面的滚动选择器
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/picker-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type PickerView = _PickerView;
    /** 嵌入页面的滚动选择器实例 */
    export type PickerViewInstance = _PickerViewInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 嵌入页面的滚动选择器
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/picker-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "picker-view": _PickerView;
  }
}
