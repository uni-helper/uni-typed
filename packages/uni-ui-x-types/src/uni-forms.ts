import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-forms.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniFormsProps = CommonProps &
  Partial<{
    /**
     * [已废弃] 旧版表单数据属性，推荐使用 modelValue
     */
    value?: any | null;
    /**
     * 表单数据，支持 v-model 双向绑定
     */
    modelValue?: any | null;
    /**
     * [已废弃] 旧版表单数据属性，优先级高于 modelValue
     */
    model?: any | null;
    /**
     * DB Schema 风格校验规则，键为字段路径
     *
     * 默认为 {}
     */
    rules?: any;
    /**
     * Standard Schema 兼容对象，例如由 Valibot、Zod 等校验库创建
     */
    schema?: any;
    /**
     * 校验错误提示方式
     *
     * 默认为 "toast"
     */
    errShowType?: string;
    /**
     * 默认校验触发时机
     *
     * 默认为 "submit"
     */
    validateTrigger?: any;
    /**
     * 标签位置
     *
     * 默认为 "left"
     */
    labelPosition?: string;
    /**
     * 单行横排布局的标签宽度，数字按 px 处理
     *
     * 默认为 ""
     */
    labelWidth?: string | number;
    /**
     * 标签文字对齐方式
     *
     * 默认为 "left"
     */
    labelAlign?: string;
    /**
     * 是否显示字段分隔线
     *
     * 默认为 false
     */
    border?: boolean;
    /**
     * 触发 validate 事件
     */
    onValidate?: (result: any) => void;
    /**
     * 触发 submit 事件
     */
    onSubmit?: (event: any) => void;
  }>;
type _UniForms = DefineComponent<_UniFormsProps>;
/** UniForms 实例 */
type _UniFormsInstance = InstanceType<_UniForms>;

export type {
  _UniForms as UniForms,
  _UniFormsInstance as UniFormsInstance,
  _UniFormsProps as UniFormsProps,
};

declare global {
  namespace UniHelper {
    /** UniForms 属性 */
    export type UniFormsProps = _UniFormsProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-forms.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniForms = _UniForms;
    /** UniForms 实例 */
    export type UniFormsInstance = _UniFormsInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-forms.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-forms": _UniForms;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-forms.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-forms": _UniFormsProps;
    }
  }
}
