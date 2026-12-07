import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-forms-item.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniFormsItemProps = CommonProps &
  Partial<{
    /**
     * 表单字段路径，支持点号路径、数组下标路径和路径数组；参与表单校验时必填
     *
     * 默认为 ""
     */
    name?: any;
    /**
     * 当前字段的 DB Schema 风格校验规则，覆盖表单中同名字段的规则
     */
    rules?: any[] | null;
    /**
     * 是否显示红色必填标记；字段是否必填由 rules 决定
     *
     * 默认为 false
     */
    required?: boolean;
    /**
     * 标签文字
     *
     * 默认为 ""
     */
    label?: string;
    /**
     * 标签下方的说明文字
     *
     * 默认为 ""
     */
    description?: string;
    /**
     * 是否在单行横排布局的行尾显示向右箭头
     *
     * 默认为 false
     */
    showArrow?: boolean;
    /**
     * 当前项的标签宽度，数字按 px 处理；不设置时跟随表单
     *
     * 默认为 ""
     */
    labelWidth?: string | number;
    /**
     * 当前项的标签文字对齐方式；不设置时跟随表单
     *
     * 默认为 ""
     */
    labelAlign?: string;
    /**
     * 当前项的标签位置；不设置时跟随表单
     *
     * 默认为 ""
     */
    labelPosition?: string;
    /**
     * 当前字段的校验触发时机；不设置时跟随表单
     */
    validateTrigger?: any;
    /**
     * 覆盖组件内部错误信息；传入 false 时不显示错误文字
     *
     * 默认为 ""
     */
    errorMessage?: string | boolean;
    /**
     * 标签文字的自定义样式类
     *
     * 默认为 ""
     */
    labelClass?: any;
    /**
     * 标签辅助说明的自定义样式类
     *
     * 默认为 ""
     */
    descriptionClass?: any;
    /**
     * 必填标记的自定义样式类
     *
     * 默认为 ""
     */
    requiredClass?: any;
    /**
     * 单行横排布局中控件区域的自定义样式类，顶部布局不使用
     *
     * 默认为 ""
     */
    contentClass?: any;
    /**
     * 控件下方错误文字的自定义样式类
     *
     * 默认为 ""
     */
    errorMessageClass?: any;
    /**
     * toast 错误提示方式下表单项错误边框的自定义样式类
     *
     * 默认为 ""
     */
    errorClass?: any;
  }>;
type _UniFormsItem = DefineComponent<_UniFormsItemProps>;
/** UniFormsItem 实例 */
type _UniFormsItemInstance = InstanceType<_UniFormsItem>;

export type {
  _UniFormsItem as UniFormsItem,
  _UniFormsItemInstance as UniFormsItemInstance,
  _UniFormsItemProps as UniFormsItemProps,
};

declare global {
  namespace UniHelper {
    /** UniFormsItem 属性 */
    export type UniFormsItemProps = _UniFormsItemProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-forms-item.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniFormsItem = _UniFormsItem;
    /** UniFormsItem 实例 */
    export type UniFormsItemInstance = _UniFormsItemInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-forms-item.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-forms-item": _UniFormsItem;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-forms-item.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-forms-item": _UniFormsItemProps;
    }
  }
}
