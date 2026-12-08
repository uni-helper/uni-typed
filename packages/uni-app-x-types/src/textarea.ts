import type { DefineComponent } from "vue";
import type { CommonProps, UniEvent } from "./common";
import type {
  UniInputChangeEvent,
  UniInputConfirmEvent,
  UniInputEvent,
  UniInputKeyboardHeightChangeEvent,
  UniTextareaBlurEvent,
  UniTextareaFocusEvent,
  UniTextareaLineChangeEvent,
} from "./events";

/**
 * 多行输入框
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/textarea.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _TextareaProps = CommonProps &
  Partial<{
    /**
     * 表单的控件名称，作为键值对的一部分与表单(form组件)一同提交
     *
     * 默认为 "textarea"
     */
    name: string;
    /**
     * 是否禁用
     *
     * 默认为 false
     */
    disabled: boolean;
    /**
     * 输入框的初始内容
     *
     * 默认为 ""
     */
    value: string;
    /**
     * 输入框为空时占位符
     *
     * 默认为 ""
     */
    placeholder: string;
    /**
     * 指定 placeholder 的样式
     *
     * 默认为 ""
     */
    placeholderStyle: string;
    /**
     * 指定 placeholder 的样式类
     *
     * 默认为 ""
     */
    placeholderClass: string;
    /**
     * 最大输入长度，0和正数为合法值，非法值的时候不限制最大长度
     *
     * 默认为 -1
     */
    maxlength: string | number;
    /**
     * 自动获取焦点，与focus属性对比，此属性只会首次生效。
     *
     * 默认为 false
     */
    autoFocus: boolean;
    /**
     * 获取焦点
     *
     * 默认为 false
     */
    focus: boolean;
    /**
     * 设置键盘右下角按钮的文字
     *
     * 默认为 "return"
     */
    confirmType: "return" | "send" | "search" | "next" | "go" | "done";
    /**
     * 指定focus时的光标位置
     *
     * 默认为 -1
     */
    cursor: number;
    /**
     * 点击键盘右下角按钮时是否保持键盘不收起
     *
     * 默认为 false
     */
    confirmHold: boolean;
    /**
     * 是否自动增高，设置auto-height时，style.height不生效
     *
     * 默认为 false
     */
    autoHeight: boolean;
    /**
     * 指定光标与键盘的距离，单位 px 。取 textarea 距离底部的距离和 cursor-spacing 指定的距离的最小值作为光标与键盘的距离
     *
     * 默认为 0
     */
    cursorSpacing: number;
    /**
     * 指定光标颜色
     *
     * 默认为 ""
     */
    cursorColor: string;
    /**
     * 光标起始位置，自动聚集时有效，需与selection-end搭配使用
     *
     * 默认为 -1
     */
    selectionStart: number;
    /**
     * 光标结束位置，自动聚集时有效，需与selection-start搭配使用
     *
     * 默认为 -1
     */
    selectionEnd: number;
    /**
     * 键盘弹起时，是否自动上推页面
     *
     * 默认为 true
     */
    adjustPosition: boolean;
    /**
     * focus时，点击页面的时候不收起键盘
     *
     * 默认为 false
     */
    holdKeyboard: boolean;
    /**
     * 是一个枚举属性，它提供了用户在编辑元素或其内容时可能输入的数据类型的提示。在符合条件的高版本webview里，uni-app的 web 和 app-vue 平台中可使用本属性。
     *
     * 默认为 "text"
     */
    inputmode:
      | "none"
      | "text"
      | "decimal"
      | "numeric"
      | "tel"
      | "search"
      | "email"
      | "url";
    /**
     * 如果 textarea 是在一个 position:fixed 的区域，需要显示指定属性 fixed 为 true
     */
    fixed: boolean;
    /**
     * 是否显示键盘上方带有”完成“按钮那一栏
     */
    showConfirmBar: boolean;
    /**
     * 是否去掉 iOS 下的默认内边距。
     *
     * 默认为 false
     */
    disableDefaultPadding: boolean;
    /**
     * 原生文本选区的背景色样式类。
     */
    selectionClass: string;
    /**
     * 点击完成时， 触发 confirm 事件，event.detail = {value: value}
     */
    onConfirm?: (event: UniInputConfirmEvent) => void;
    /**
     * 当键盘输入时，触发 input 事件，event.detail = {value, cursor}， @input 处理函数的返回值并不会反映到 textarea 上
     */
    onInput?: (event: UniInputEvent) => void;
    /**
     * 输入框行数变化时调用，event.detail = {height: 0, heightRpx: 0, lineCount: 0}
     */
    onLinechange?: (event: UniTextareaLineChangeEvent) => void;
    /**
     * 输入框失去焦点时触发，event.detail = {value, cursor}
     */
    onBlur?: (event: UniTextareaBlurEvent) => void;
    /**
     * 键盘高度发生变化的时候触发此事件，event.detail = {height: height, duration: duration}
     */
    onKeyboardheightchange?: (event: UniInputKeyboardHeightChangeEvent) => void;
    /**
     * 输入框聚焦时触发，event.detail = { value, height }，height 为键盘高度，在基础库 1.9.90 起支持
     */
    onFocus?: (event: UniTextareaFocusEvent) => void;
    /**
     * 非聚焦状态内容改变时触发（仅组件失去焦点时且用户输入改变内容才触发）
     */
    onChange?: (event: UniInputChangeEvent) => void;
    onUpdateValue?: (event: UniEvent) => void;
  }>;

type _Textarea = DefineComponent<_TextareaProps>;

/** 多行输入框实例 */
type _TextareaInstance = InstanceType<_Textarea>;

export type {
  _Textarea as Textarea,
  _TextareaInstance as TextareaInstance,
  _TextareaProps as TextareaProps,
};

declare global {
  namespace UniHelper {
    /** 多行输入框属性 */
    export type TextareaProps = _TextareaProps;
    /**
     * 多行输入框
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/textarea.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Textarea = _Textarea;
    /** 多行输入框实例 */
    export type TextareaInstance = _TextareaInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 多行输入框
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/textarea.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    textarea: _Textarea;
  }
}

// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * 多行输入框
       *
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/textarea.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      textarea: _TextareaProps;
    }
  }
}

// 3.4 <= Vue
declare module "vue" {
  interface IntrinsicElementAttributes {
    /**
     * 多行输入框
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/textarea.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    /* @ts-expect-error Override. */
    textarea: _TextareaProps;
  }
}
