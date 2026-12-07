import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-time-format.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniTimeFormatProps = CommonProps &
  Partial<{
    /**
     * 需要格式化的时间戳，支持秒级（10 位）或毫秒级（13 位），秒级会自动换算成毫秒
     */
    timestamp?: number;
    /**
     * 输出格式。"datetime" 输出 YYYY-MM-DD HH:mm；"date" 输出 YYYY-MM-DD；"time" 输出 HH:mm:ss；"relative" 输出相对时间（刚刚 / N 分钟前 / N 小时前 / 昨天 HH:mm / 完整日期）
     *
     * 默认为 "datetime"
     */
    format?: string;
  }>;
type _UniTimeFormat = DefineComponent<_UniTimeFormatProps>;
/** UniTimeFormat 实例 */
type _UniTimeFormatInstance = InstanceType<_UniTimeFormat>;

export type {
  _UniTimeFormat as UniTimeFormat,
  _UniTimeFormatInstance as UniTimeFormatInstance,
  _UniTimeFormatProps as UniTimeFormatProps,
};

declare global {
  namespace UniHelper {
    /** UniTimeFormat 属性 */
    export type UniTimeFormatProps = _UniTimeFormatProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-time-format.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniTimeFormat = _UniTimeFormat;
    /** UniTimeFormat 实例 */
    export type UniTimeFormatInstance = _UniTimeFormatInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-time-format.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-time-format": _UniTimeFormat;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-time-format.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-time-format": _UniTimeFormatProps;
    }
  }
}
