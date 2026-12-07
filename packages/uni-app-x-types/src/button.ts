import type { DefineComponent } from "vue";
import type { CommonProps, UniEvent } from "./common";

/**
 * 按钮
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/button.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _ButtonProps = CommonProps &
  Partial<{
    /**
     * 是否禁用
     *
     * 默认为 false
     */
    disabled: boolean;
    /**
     * 指定按下去的样式类。当 hover-class="none" 时，没有点击态效果
     *
     * 默认为 "button-hover"
     */
    hoverClass: string;
    /**
     * 指定是否阻止本节点的祖先节点出现点击态
     *
     * 默认为 false
     */
    hoverStopPropagation: boolean;
    /**
     * 按住后多久出现点击态，单位毫秒
     *
     * 默认为 20
     */
    hoverStartTime: number;
    /**
     * 手指松开后点击态保留时间，单位毫秒
     *
     * 默认为 70
     */
    hoverStayTime: number;
    /**
     * 按钮大小
     *
     * 默认为 "default"
     */
    size: "default" | "mini";
    /**
     * 按钮类型
     *
     * 默认为 "default"
     */
    type: "default" | "primary" | "warn";
    /**
     * 按钮是否镂空，背景色透明
     *
     * 默认为 false
     */
    plain: boolean;
    /**
     * 名称前是否带 loading 图标
     *
     * 默认为 false
     */
    loading: boolean;
    /**
     * 用于 form 组件，点击分别会触发 form 组件的 submit/reset 事件
     */
    formType: "submit" | "reset";
    /**
     * 开放能力
     */
    openType:
      | "agreePrivacyAuthorization"
      | "feedback"
      | "share"
      | "getUserInfo"
      | "contact"
      | "getPhoneNumber"
      | "launchApp"
      | "openSetting"
      | "chooseAvatar"
      | "getAuthorize"
      | "lifestyle"
      | "contactShare"
      | "openGroupProfile"
      | "openGuildProfile"
      | "openPublicProfile"
      | "shareMessageToFriend"
      | "addFriend"
      | "addColorSign"
      | "addGroupApp"
      | "addToFavorites"
      | "chooseAddress"
      | "chooseInvoiceTitle"
      | "login"
      | "subscribe"
      | "favorite"
      | "watchLater"
      | "openProfile"
      | "liveActivity"
      | "getRealtimePhoneNumber";
    /**
     * 指定返回用户信息的语言，zh_CN 简体中文，zh_TW 繁体中文，en 英文。
     */
    lang: "en" | "zh_CN" | "zh_TW";
    /**
     * 会话来源
     */
    sessionFrom: string;
    /**
     * 会话内消息卡片标题
     */
    sendMessageTitle: string;
    /**
     * 会话内消息卡片点击跳转应用路径
     */
    sendMessagePath: string;
    /**
     * 会话内消息卡片图片
     */
    sendMessageImg: string;
    /**
     * 显示会话内消息卡片
     */
    showMessageCard: boolean;
    /**
     * 打开 APP 时，向 APP 传递的参数
     */
    appParameter: string;
    /**
     * 打开群资料卡时，传递的群号
     */
    groupId: string;
    /**
     * 打开频道页面时，传递的频道号
     */
    guildId: string;
    /**
     * 打开公众号资料卡时，传递的号码
     */
    publicId: string;
    /**
     * *(boolean)*当手机号快速验证或手机号实时验证额度用尽时，是否对用户展示“申请获取你的手机号，但该功能使用次数已达当前小程序上限，暂时无法使用”的提示，默认展示，open-type="getPhoneNumber" 或 open-type="getRealtimePhoneNumber" 时有效
     */
    phoneNumberNoQuotaToast: boolean;
    /**
     * *(eventhandle)*新的一次性订阅消息下发机制回调，open-type=liveActivity时有效
     */
    createliveactivity: (event: UniEvent) => void;
    /**
     * loading 图标的类名
     */
    loadingClass: string;
    /**
     * loading 文案的类名
     */
    loadingTextClass: string;
    /**
     * iOS 雪花加载效果
     *
     * 默认为 false
     */
    iosLoadingSnow: boolean;
    /**
     * 用户点击该按钮时，会返回获取到的用户信息，回调的detail数据与uni.getUserInfo返回的一致
     */
    onGetuserinfo?: (event: UniEvent) => void;
    /**
     * 客服消息回调
     */
    onContact?: (event: UniEvent) => void;
    /**
     * 获取用户手机号回调
     */
    onGetphonenumber?: (event: UniEvent) => void;
    /**
     * 当使用开放能力时，发生错误的回调
     */
    onError?: (event: UniEvent) => void;
    /**
     * 在打开授权设置页后回调
     */
    onOpensetting?: (event: UniEvent) => void;
    /**
     * 打开 APP 成功的回调
     */
    onLaunchapp?: (event: UniEvent) => void;
    /**
     * 获取用户头像回调
     */
    onChooseavatar?: (event: UniEvent) => void;
    /**
     * 调起用户编辑并选择收货地址的回调
     */
    onChooseaddress?: (event: UniEvent) => void;
    /**
     * 用户选择发票抬头的回调
     */
    onChooseinvoicetitle?: (event: UniEvent) => void;
    /**
     * 添加群应用的回调
     */
    onAddgroupapp?: (event: UniEvent) => void;
    /**
     * 订阅消息授权回调
     */
    onSubscribe?: (event: UniEvent) => void;
    /**
     * 登录回调
     */
    onLogin?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*手机号实时验证回调，open-type=getRealtimePhoneNumber 时有效。Tips：在触发 bindgetrealtimephonenumber 回调后应立即隐藏手机号按钮组件，或置为 disabled 状态，避免用户重复授权手机号产生额外费用。
     */
    onGetrealtimephonenumber?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*用户同意隐私协议事件回调，open-type=agreePrivacyAuthorization时有效 （Tips: 如果使用 onNeedPrivacyAuthorization 接口，需要在 bindagreeprivacyauthorization 触发后再调用 resolve({ event: "agree", buttonId })）
     */
    onAgreeprivacyauthorization?: (event: UniEvent) => void;
  }>;

type _Button = DefineComponent<_ButtonProps>;

/** 按钮实例 */
type _ButtonInstance = InstanceType<_Button>;

export type {
  _Button as Button,
  _ButtonInstance as ButtonInstance,
  _ButtonProps as ButtonProps,
};

declare global {
  namespace UniHelper {
    /** 按钮属性 */
    export type ButtonProps = _ButtonProps;
    /**
     * 按钮
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/button.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Button = _Button;
    /** 按钮实例 */
    export type ButtonInstance = _ButtonInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 按钮
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/button.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    button: _Button;
  }
}

// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * 按钮
       *
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/button.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      button: _ButtonProps;
    }
  }
}

// 3.4 <= Vue
declare module "vue" {
  interface IntrinsicElementAttributes {
    /**
     * 按钮
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/button.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    /* @ts-expect-error Override. */
    button: _ButtonProps;
  }
}
