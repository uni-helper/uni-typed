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
type _PickerViewProps = CommonProps &
  Partial<{
    /**
     * 表单的控件名称，作为键值对的一部分与表单(form组件)一同提交。
     */
    name: string;
    /**
     * 表单的控件值，作为键值对的一部分与表单(form组件)一同提交。
     */
    value: number[];
    /**
     * 指示器样式。
     */
    indicatorStyle: string;
    /**
     * 指示器类。
     */
    indicatorClass: string;
    /**
     * 设置蒙层的样式。
     */
    maskStyle: string;
    /**
     * 遮罩顶部类。
     */
    maskTopStyle: string;
    /**
     * 遮罩底部类。
     */
    maskBottomStyle: string;
    /**
     * 遮罩类。
     */
    maskClass: string;
  }>;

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
