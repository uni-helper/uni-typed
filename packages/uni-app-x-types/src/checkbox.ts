import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 多选项。在1组check-group中可选择多个
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/checkbox.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _CheckboxProps = CommonProps &
  Partial<{
    /**
     * 是否禁用
     *
     * 默认为 false
     */
    disabled: boolean;
    /**
     * 表单的控件名称，作为键值对的一部分与表单(form组件)一同提交
     */
    value: string;
    /**
     * 当前是否选中，可用来设置默认选中
     *
     * 默认为 false
     */
    checked: boolean;
    /**
     * checkbox默认的背景颜色
     *
     * 默认为 "#ffffff"
     */
    backgroundColor: string;
    /**
     * checkbox默认的边框颜色
     *
     * 默认为 "#d1d1d1"
     */
    borderColor: string;
    /**
     * checkbox选中时的背景颜色
     *
     * 默认为 "#ffffff"
     */
    activeBackgroundColor: string;
    /**
     * checkbox选中时的边框颜色
     *
     * 默认为 "#d1d1d1"
     */
    activeBorderColor: string;
    /**
     * checkbox的图标颜色，优先级大于color属性
     *
     * 默认为 "#007aff"
     */
    foreColor: string;
    /**
     * 复选框选中图标的类名
     */
    iconClass: string;
    /**
     * 复选框未选中的类名
     */
    checkboxClass: string;
    /**
     * 复选框选中的类名
     */
    checkboxActiveClass: string;
    /**
     * checkbox 的颜色，同 css 的 color。
     */
    color: string;
    /**
     * checkbox 图标的颜色。优先级高于 color。
     */
    iconColor: string;
  }>;

type _Checkbox = DefineComponent<_CheckboxProps>;

/** 多选项。在1组check-group中可选择多个实例 */
type _CheckboxInstance = InstanceType<_Checkbox>;

export type {
  _Checkbox as Checkbox,
  _CheckboxInstance as CheckboxInstance,
  _CheckboxProps as CheckboxProps,
};

declare global {
  namespace UniHelper {
    /** 多选项。在1组check-group中可选择多个属性 */
    export type CheckboxProps = _CheckboxProps;
    /**
     * 多选项。在1组check-group中可选择多个
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/checkbox.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Checkbox = _Checkbox;
    /** 多选项。在1组check-group中可选择多个实例 */
    export type CheckboxInstance = _CheckboxInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 多选项。在1组check-group中可选择多个
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/checkbox.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    checkbox: _Checkbox;
  }
}
