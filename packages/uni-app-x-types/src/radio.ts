import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 单选项。在1组radio-group中只能选中1个
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/radio.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _RadioProps = CommonProps &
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
     * radio默认的背景颜色
     *
     * 默认为 "#ffffff"
     */
    backgroundColor: string;
    /**
     * radio默认的边框颜色
     *
     * 默认为 "#d1d1d1"
     */
    borderColor: string;
    /**
     * radio选中时的背景颜色，优先级大于color属性
     *
     * 默认为 "#007AFF"
     */
    activeBackgroundColor: string;
    /**
     * radio选中时的边框颜色
     *
     * 默认为 ""
     */
    activeBorderColor: string;
    /**
     * radio的图标颜色
     *
     * 默认为 "#ffffff"
     */
    foreColor: string;
    /**
     * 单选框图标的类名
     */
    iconClass: string;
    /**
     * 单选框的类名
     */
    radioClass: string;
    /**
     * 单选框选中的类名
     */
    radioActiveClass: string;
  }>;

type _Radio = DefineComponent<_RadioProps>;

/** 单选项。在1组radio-group中只能选中1个实例 */
type _RadioInstance = InstanceType<_Radio>;

export type {
  _Radio as Radio,
  _RadioInstance as RadioInstance,
  _RadioProps as RadioProps,
};

declare global {
  namespace UniHelper {
    /** 单选项。在1组radio-group中只能选中1个属性 */
    export type RadioProps = _RadioProps;
    /**
     * 单选项。在1组radio-group中只能选中1个
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/radio.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Radio = _Radio;
    /** 单选项。在1组radio-group中只能选中1个实例 */
    export type RadioInstance = _RadioInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 单选项。在1组radio-group中只能选中1个
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/radio.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    radio: _Radio;
  }
}
