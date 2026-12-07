import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";
import type { UniFormResetEvent, UniFormSubmitEvent } from "./events";

/**
 * 表单
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/form.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _FormProps = CommonProps &
  Partial<{
    /**
     * 是否禁用
     *
     * 默认为 false
     */
    disabled: boolean;
    /**
     * 是否返回 formId 用于发送模板消息
     */
    reportSubmit: boolean;
    /**
     * *(number)*等待一段时间（毫秒数）以确认 formId 是否生效。如果未指定这个参数，formId 有很小的概率是无效的（如遇到网络失败的情况）。指定这个参数将可以检测 formId 是否有效，以这个参数的时间作为这项检测的超时时间。如果失败，将返回 requestFormId:fail 开头的 formId
     */
    reportSubmitTimeout: number;
    /**
     * 携带 form 中的数据触发 submit 事件，event.detail = {value : {'name': 'value'}}
     */
    onSubmit?: (event: UniFormSubmitEvent) => void;
    /**
     * 表单重置时会触发 reset 事件
     */
    onReset?: (event: UniFormResetEvent) => void;
  }>;

type _Form = DefineComponent<_FormProps>;

/** 表单实例 */
type _FormInstance = InstanceType<_Form>;

export type {
  _Form as Form,
  _FormInstance as FormInstance,
  _FormProps as FormProps,
};

declare global {
  namespace UniHelper {
    /** 表单属性 */
    export type FormProps = _FormProps;
    /**
     * 表单
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/form.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Form = _Form;
    /** 表单实例 */
    export type FormInstance = _FormInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 表单
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/form.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    form: _Form;
  }
}

// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * 表单
       *
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/form.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      form: _FormProps;
    }
  }
}

// 3.4 <= Vue
declare module "vue" {
  interface IntrinsicElementAttributes {
    /**
     * 表单
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/form.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    /* @ts-expect-error Override. */
    form: _FormProps;
  }
}
