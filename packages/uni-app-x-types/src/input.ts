import type { DefineComponent } from "vue";
import type { CommonProps, UniEvent } from "./common";
import type {
  UniInputBlurEvent,
  UniInputChangeEvent,
  UniInputConfirmEvent,
  UniInputEvent,
  UniInputFocusEvent,
  UniInputKeyboardHeightChangeEvent,
} from "./events";

/**
 * 输入框
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/input.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _InputProps = CommonProps &
  Partial<{
    /**
     * 表单的控件名称，作为键值对的一部分与表单(form组件)一同提交
     *
     * 默认为 "input"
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
    value: string | number;
    /**
     * input的类型
     *
     * 默认为 "text"
     */
    type:
      | "none"
      | "email"
      | "url"
      | "text"
      | "number"
      | "idcard"
      | "digit"
      | "tel"
      | "safe-password"
      | "nickname";
    /**
     * 是否是密码类型
     *
     * 默认为 false
     */
    password: boolean;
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
    maxlength: number;
    /**
     * 指定光标与键盘的距离，单位 px 。取 input 距离底部的距离和 cursor-spacing 指定的距离的最小值作为光标与键盘的距离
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
     * 设置键盘右下角按钮的文字，仅在 type为text 时生效。
     *
     * 默认为 "done"
     */
    confirmType: "send" | "search" | "next" | "go" | "done";
    /**
     * 点击键盘右下角按钮时是否保持键盘不收起
     *
     * 默认为 false
     */
    confirmHold: boolean;
    /**
     * 指定focus时的光标位置
     *
     * 默认为 -1
     */
    cursor: number;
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
    adjustPosition:
      | "none"
      | "text"
      | "decimal"
      | "numeric"
      | "tel"
      | "search"
      | "email"
      | "url";
    /**
     * 文本区域的语义，根据类型自动填充
     */
    textContentType: "oneTimeCode";
    /**
     * focus时，点击页面的时候不收起键盘
     *
     * 默认为 false
     */
    holdKeyboard: boolean;
    /**
     * 安全键盘加密公钥的路径，只支持包内路径
     */
    safePasswordCertPath: string;
    /**
     * 安全键盘输入密码长度
     */
    safePasswordLength: number;
    /**
     * 安全键盘加密时间戳
     */
    safePasswordTimeStamp: number;
    /**
     * 安全键盘加密盐值
     */
    safePasswordNonce: string;
    /**
     * 安全键盘计算 hash 盐值，若指定custom-hash 则无效
     */
    safePasswordSalt: string;
    /**
     * 安全键盘计算 hash 的算法表达式
     */
    safePasswordCustomHash: string;
    /**
     * 当 type 为 number, digit, idcard 数字键盘是否随机排列
     */
    randomNumber: boolean;
    /**
     * 是否为受控组件。为 true 时，value 内容会完全受 setData 控制
     */
    controlled: boolean;
    /**
     * 是否强制使用系统键盘和 Web-view 创建的 input 元素。为 true 时，confirm-type、confirm-hold 可能失效
     */
    alwaysSystem: boolean;
    /**
     * 强制 input 处于同层状态，默认 focus 时 input 会切到非同层状态 (仅在 iOS 下生效)
     */
    alwaysEmbed: boolean;
    /**
     * 当键盘输入时，触发input事件，event.detail = {value, cursor}，处理函数可以直接 return 一个字符串，将替换输入框的内容。
     */
    onInput?: (event: UniInputEvent) => void;
    /**
     * 输入框聚焦时触发，event.detail = { value, height }，height 为键盘高度
     */
    onFocus?: (event: UniInputFocusEvent) => void;
    /**
     * 输入框失去焦点时触发，event.detail = {value: value}
     */
    onBlur?: (event: UniInputBlurEvent) => void;
    /**
     * 键盘高度发生变化的时候触发此事件，event.detail = {height: height, duration: duration}
     */
    onKeyboardheightchange?: (event: UniInputKeyboardHeightChangeEvent) => void;
    /**
     * 非聚焦状态内容改变时触发（仅组件失去焦点时且用户输入改变内容才触发），event.detail = {value: value}
     */
    onChange?: (event: UniInputChangeEvent) => void;
    /**
     * 点击完成按钮时触发，event.detail = {value: value}
     */
    onConfirm?: (event: UniInputConfirmEvent) => void;
    /**
     * *(eventhandle)*用户昵称审核完毕后触发，仅在 type 为 "nickname" 时有效，event.detail = { pass, timeout }
     */
    onNicknamereview?: (event: UniEvent) => void;
    onUpdateValue?: (event: UniEvent) => void;
  }>;

type _Input = DefineComponent<_InputProps>;

/** 输入框实例 */
type _InputInstance = InstanceType<_Input>;

export type {
  _Input as Input,
  _InputInstance as InputInstance,
  _InputProps as InputProps,
};

declare global {
  namespace UniHelper {
    /** 输入框属性 */
    export type InputProps = _InputProps;
    /**
     * 输入框
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/input.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Input = _Input;
    /** 输入框实例 */
    export type InputInstance = _InputInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 输入框
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/input.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    input: _Input;
  }
}

// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * 输入框
       *
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/input.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      input: _InputProps;
    }
  }
}

// 3.4 <= Vue
declare module "vue" {
  interface IntrinsicElementAttributes {
    /**
     * 输入框
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/input.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    /* @ts-expect-error Override. */
    input: _InputProps;
  }
}
