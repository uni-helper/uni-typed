import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 单选框组
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/radio-group.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _RadioGroupProps = CommonProps &
  Partial<{
    /**
     * 表单的控件名称，作为键值对的一部分与表单(form组件)一同提交。
     */
    name: string;
  }>;

type _RadioGroup = DefineComponent<_RadioGroupProps>;

/** 单选框组实例 */
type _RadioGroupInstance = InstanceType<_RadioGroup>;

export type {
  _RadioGroup as RadioGroup,
  _RadioGroupInstance as RadioGroupInstance,
  _RadioGroupProps as RadioGroupProps,
};

declare global {
  namespace UniHelper {
    /** 单选框组属性 */
    export type RadioGroupProps = _RadioGroupProps;
    /**
     * 单选框组
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/radio-group.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type RadioGroup = _RadioGroup;
    /** 单选框组实例 */
    export type RadioGroupInstance = _RadioGroupInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 单选框组
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/radio-group.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "radio-group": _RadioGroup;
  }
}
