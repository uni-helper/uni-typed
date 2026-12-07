import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-data-picker.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniDataPickerProps = CommonProps &
  Partial<{
    /**
     * 默认为 ''
     */
    placeholder?: string;
    /**
     * 默认为 false
     */
    readonly?: boolean;
    /**
     * 默认为 '/'
     */
    split?: string;
    /**
     * 默认为 true
     */
    ellipsis?: boolean;
    /**
     * 默认为 ''
     */
    inputClass?: string;
    /**
     * 默认为 ''
     */
    errorClass?: string;
    /**
     * 默认为 ''
     */
    popupTitle?: string;
    /**
     * 默认为 ''
     */
    popupClass?: string;
    /**
     * 默认为 ''
     */
    maskClass?: string;
    /**
     * 默认为 ''
     */
    coverClass?: string;
    /**
     * 触发 popupopened 事件
     */
    onPopupopened?: () => void;
    /**
     * 触发 popupclosed 事件
     */
    onPopupclosed?: () => void;
    /**
     * 触发 nodeclick 事件
     */
    onNodeclick?: () => void;
    /**
     * 触发 change 事件
     */
    onChange?: () => void;
    /**
     * 触发 input 事件
     */
    onInput?: () => void;
    /**
     * 触发 inputclick 事件
     */
    onInputclick?: () => void;
  }>;
type _UniDataPicker = DefineComponent<_UniDataPickerProps>;
/** UniDataPicker 实例 */
type _UniDataPickerInstance = InstanceType<_UniDataPicker>;

export type {
  _UniDataPicker as UniDataPicker,
  _UniDataPickerInstance as UniDataPickerInstance,
  _UniDataPickerProps as UniDataPickerProps,
};

declare global {
  namespace UniHelper {
    /** UniDataPicker 属性 */
    export type UniDataPickerProps = _UniDataPickerProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-data-picker.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniDataPicker = _UniDataPicker;
    /** UniDataPicker 实例 */
    export type UniDataPickerInstance = _UniDataPickerInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-data-picker.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-data-picker": _UniDataPicker;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-data-picker.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-data-picker": _UniDataPickerProps;
    }
  }
}
