import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-easyinput.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniEasyinputProps = CommonProps &
  Partial<{
    /**
     * 输入内容，支持 v-model；同时传入 value 时优先使用 modelValue
     *
     * 默认为 ""
     */
    modelValue?: string | number | null;
    /**
     * 不使用 v-model 时传入的输入内容；同时传入 modelValue 时不生效，内容更新时不触发 update:value
     *
     * 默认为 ""
     */
    value?: string | number | null;
    /**
     * 原生表单控件名称，透传给 input / textarea
     *
     * 默认为 ""
     */
    name?: string;
    /**
     * 输入类型。textarea 渲染多行输入框，password 渲染密码输入框，其余透传给原生单行输入
     *
     * 默认为 "text"
     */
    type?: string;
    /**
     * 占位文字
     *
     * 默认为 ""
     */
    placeholder?: string;
    /**
     * 是否禁用
     *
     * 默认为 false
     */
    disabled?: boolean;
    /**
     * 最大输入长度，透传给 input / textarea
     *
     * 默认为 -1
     */
    maxlength?: number;
    /**
     * 是否聚焦
     *
     * 默认为 false
     */
    focus?: boolean;
    /**
     * 键盘右下角按钮类型；单行输入默认 done，多行输入在未设置或设置为 done 时使用 return
     *
     * 默认为 "done"
     */
    confirmType?: string;
    /**
     * 光标与键盘的距离，单位 px，透传给 input / textarea
     *
     * 默认为 0
     */
    cursorSpacing?: number;
    /**
     * 键盘弹起时是否自动上推页面，透传给 input / textarea
     *
     * 默认为 false
     */
    adjustPosition?: boolean;
    /**
     * 是否自动增高，仅当 type 为 textarea 时生效
     *
     * 默认为 false
     */
    autoHeight?: boolean;
    /**
     * 是否显示清空图标，仅对单行 input 生效
     *
     * 默认为 false
     */
    clearable?: boolean;
    /**
     * type 为 password 时是否显示密码显隐图标
     *
     * 默认为 false
     */
    passwordIcon?: boolean;
    /**
     * input / textarea 的自定义样式类
     *
     * 默认为 ""
     */
    inputClass?: any;
    /**
     * 占位文字的自定义样式类
     *
     * 默认为 ""
     */
    placeholderClass?: any;
    /**
     * 清空和密码显隐图标的自定义样式类
     *
     * 默认为 ""
     */
    iconClass?: any;
    /**
     * 触发 input 事件
     */
    onInput?: (value: string) => void;
    /**
     * 触发 focus 事件
     */
    onFocus?: (event: any) => void;
    /**
     * 触发 blur 事件
     */
    onBlur?: (event: any) => void;
    /**
     * 触发 confirm 事件
     */
    onConfirm?: (value: string) => void;
    /**
     * 触发 change 事件
     */
    onChange?: (value: string) => void;
    /**
     * 触发 clear 事件
     */
    onClear?: () => void;
    /**
     * 触发 eyes 事件
     */
    onEyes?: (visible: boolean) => void;
    /**
     * 触发 keyboardheightchange 事件
     */
    onKeyboardheightchange?: (event: any) => void;
  }>;
type _UniEasyinput = DefineComponent<_UniEasyinputProps>;
/** UniEasyinput 实例 */
type _UniEasyinputInstance = InstanceType<_UniEasyinput>;

export type {
  _UniEasyinput as UniEasyinput,
  _UniEasyinputInstance as UniEasyinputInstance,
  _UniEasyinputProps as UniEasyinputProps,
};

declare global {
  namespace UniHelper {
    /** UniEasyinput 属性 */
    export type UniEasyinputProps = _UniEasyinputProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-easyinput.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniEasyinput = _UniEasyinput;
    /** UniEasyinput 实例 */
    export type UniEasyinputInstance = _UniEasyinputInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-easyinput.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-easyinput": _UniEasyinput;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-easyinput.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-easyinput": _UniEasyinputProps;
    }
  }
}
