import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";
import type { UniSwitchChangeEvent } from "./events";

/**
 * 开关选择器
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/switch.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _SwitchProps = CommonProps &
  Partial<{
    /**
     * 表单的控件名称，作为键值对的一部分与表单(form组件)一同提交
     */
    name: string;
    /**
     * 当前是否选中，可用来设置默认选中
     *
     * 默认为 false
     */
    checked: boolean;
    /**
     * 样式，有效值：switch, checkbox
     */
    type: "switch" | "checkbox";
    /**
     * switch 的关闭状态背景颜色
     */
    backgroundColor: string;
    /**
     * switch 的开启状态背景颜色
     */
    activeBackgroundColor: string;
    /**
     * switch 的滑块背景颜色
     */
    foreColor: string;
    /**
     * switch 的开启状态下的滑块背景颜色
     */
    activeForeColor: string;
    /**
     * 是否禁用
     *
     * 默认为 false
     */
    disabled: boolean;
    /**
     * 开关选择器滑块的类名
     */
    thumbClass: string;
    /**
     * 开关选择器滑块选中的类名
     */
    thumbActiveClass: string;
    /**
     * 开关选择器选中的类名
     */
    switchActiveClass: string;
    /**
     * switch 的颜色，同 css 的 color。
     */
    color: string;
    /**
     * checked 改变时触发 change 事件，event.detail={ value:checked}
     */
    onChange?: (event: UniSwitchChangeEvent) => void;
  }>;

type _Switch = DefineComponent<_SwitchProps>;

/** 开关选择器实例 */
type _SwitchInstance = InstanceType<_Switch>;

export type {
  _Switch as Switch,
  _SwitchInstance as SwitchInstance,
  _SwitchProps as SwitchProps,
};

declare global {
  namespace UniHelper {
    /** 开关选择器属性 */
    export type SwitchProps = _SwitchProps;
    /**
     * 开关选择器
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/switch.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Switch = _Switch;
    /** 开关选择器实例 */
    export type SwitchInstance = _SwitchInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 开关选择器
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/switch.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    switch: _Switch;
  }
}

// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * 开关选择器
       *
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/switch.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      switch: _SwitchProps;
    }
  }
}

// 3.4 <= Vue
declare module "vue" {
  interface IntrinsicElementAttributes {
    /**
     * 开关选择器
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/switch.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    /* @ts-expect-error Override. */
    switch: _SwitchProps;
  }
}
