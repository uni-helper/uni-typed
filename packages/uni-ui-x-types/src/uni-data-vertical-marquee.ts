import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-data-vertical-marquee.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniDataVerticalMarqueeProps = CommonProps &
  Partial<{
    /**
     * 本地数据，支持对象数组 [{ text, value }] 或字符串数组 ["公告1", "公告2"]
     *
     * 默认为 []
     */
    localdata?: any[];
    /**
     * uniCloud 数据库集合名称；设置后且未提供 localdata 时使用云端数据
     *
     * 默认为 ""
     */
    collection?: string;
    /**
     * 滚动间隔毫秒数
     *
     * 默认为 3000
     */
    interval?: number;
    /**
     * 文字 external class
     *
     * 默认为 ""
     */
    textClass?: string;
    /**
     * 默认为 ""
     */
    field?: string;
    /**
     * 排序字段及正序倒序设置
     *
     * 默认为 ""
     */
    orderby?: string;
    /**
     * 查询条件
     *
     * 默认为 ""
     */
    where?: any;
    /**
     * 每页数据数量
     *
     * 默认为 20
     */
    pageSize?: number;
    /**
     * 触发 click 事件
     */
    onClick?: (event: any) => void;
    /**
     * 触发 change 事件
     */
    onChange?: (event: any) => void;
  }>;
type _UniDataVerticalMarquee = DefineComponent<_UniDataVerticalMarqueeProps>;
/** UniDataVerticalMarquee 实例 */
type _UniDataVerticalMarqueeInstance = InstanceType<_UniDataVerticalMarquee>;

export type {
  _UniDataVerticalMarquee as UniDataVerticalMarquee,
  _UniDataVerticalMarqueeInstance as UniDataVerticalMarqueeInstance,
  _UniDataVerticalMarqueeProps as UniDataVerticalMarqueeProps,
};

declare global {
  namespace UniHelper {
    /** UniDataVerticalMarquee 属性 */
    export type UniDataVerticalMarqueeProps = _UniDataVerticalMarqueeProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-data-vertical-marquee.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniDataVerticalMarquee = _UniDataVerticalMarquee;
    /** UniDataVerticalMarquee 实例 */
    export type UniDataVerticalMarqueeInstance =
      _UniDataVerticalMarqueeInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-data-vertical-marquee.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-data-vertical-marquee": _UniDataVerticalMarquee;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-data-vertical-marquee.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-data-vertical-marquee": _UniDataVerticalMarqueeProps;
    }
  }
}
