import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-data-picker-view.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniDataPickerViewProps = CommonProps &
  Partial<{
    /**
     * 默认为 false
     */
    inDataPicker?: boolean;
    /**
     * 默认为 true
     */
    ellipsis?: boolean;
    /**
     * 默认为 ''
     */
    tabItemClass?: string;
    /**
     * 默认为 ''
     */
    listViewClass?: string;
    /**
     * 默认为 ''
     */
    listItemClass?: string;
    /**
     * 默认为 ''
     */
    listItemTextClass?: string;
    /**
     * 默认为 ''
     */
    listItemCheckClass?: string;
    /**
     * 默认为 ''
     */
    loadingClass?: string;
    /**
     * 默认为 ''
     */
    errorClass?: string;
    /**
     * 触发 nodeclick 事件
     */
    onNodeclick?: () => void;
    /**
     * 触发 change 事件
     */
    onChange?: () => void;
  }>;
type _UniDataPickerView = DefineComponent<_UniDataPickerViewProps>;
/** UniDataPickerView 实例 */
type _UniDataPickerViewInstance = InstanceType<_UniDataPickerView>;

export type {
  _UniDataPickerView as UniDataPickerView,
  _UniDataPickerViewInstance as UniDataPickerViewInstance,
  _UniDataPickerViewProps as UniDataPickerViewProps,
};

declare global {
  namespace UniHelper {
    /** UniDataPickerView 属性 */
    export type UniDataPickerViewProps = _UniDataPickerViewProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-data-picker-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniDataPickerView = _UniDataPickerView;
    /** UniDataPickerView 实例 */
    export type UniDataPickerViewInstance = _UniDataPickerViewInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-data-picker-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-data-picker-view": _UniDataPickerView;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-data-picker-view.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-data-picker-view": _UniDataPickerViewProps;
    }
  }
}
