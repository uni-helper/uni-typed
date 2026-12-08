import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 多选框组
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/checkbox-group.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _CheckboxGroupProps = CommonProps &
  Partial<{
    /**
     * 表单的控件名称，作为键值对的一部分与表单(form组件)一同提交。
     */
    name: string;
  }>;

type _CheckboxGroup = DefineComponent<_CheckboxGroupProps>;

/** 多选框组实例 */
type _CheckboxGroupInstance = InstanceType<_CheckboxGroup>;

export type {
  _CheckboxGroup as CheckboxGroup,
  _CheckboxGroupInstance as CheckboxGroupInstance,
  _CheckboxGroupProps as CheckboxGroupProps,
};

declare global {
  namespace UniHelper {
    /** 多选框组属性 */
    export type CheckboxGroupProps = _CheckboxGroupProps;
    /**
     * 多选框组
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/checkbox-group.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type CheckboxGroup = _CheckboxGroup;
    /** 多选框组实例 */
    export type CheckboxGroupInstance = _CheckboxGroupInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 多选框组
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/checkbox-group.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "checkbox-group": _CheckboxGroup;
  }
}
