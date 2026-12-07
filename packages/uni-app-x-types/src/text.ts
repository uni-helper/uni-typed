import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 文本
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/text.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _TextProps = CommonProps &
  Partial<{
    /**
     * 文本是否可选，蒸汽模式（Vapor）推荐使用user-select替换
     *
     * 默认为 false
     */
    selectable: boolean;
    /**
     * 显示连续空格，App平台蒸汽模式（Vapor）已废弃此属性
     */
    space: "ensp" | "emsp" | "nbsp";
    /**
     * 是否解码，App平台蒸汽模式（Vapor）已废弃此属性
     *
     * 默认为 false
     */
    decode: boolean;
    /**
     * 文本是否可选，Web平台该属性会使文本节点显示为 inline-block，App平台弹出"复制"菜单
     *
     * 默认为 false
     */
    userSelect: boolean;
    /**
     * 指定按下去的样式类。当 hover-class="none" 时，没有点击态效果
     *
     * 默认为 "none"
     */
    hoverClass: string;
    /**
     * 指定是否阻止本节点的祖先节点出现点击态(祖先节点：指根节点到该节点路径上的所有节点都是这个节点的祖先节点)
     *
     * 默认为 false
     */
    hoverStopPropagation: boolean;
    /**
     * 按住后多久出现点击态，单位毫秒
     *
     * 默认为 50
     */
    hoverStartTime: number;
    /**
     * 手指松开后点击态保留时间，单位毫秒
     *
     * 默认为 400
     */
    hoverStayTime: number;
    /**
     * 文本的最大行数，默认不限制最大行数
     */
    maxLines: number;
    /**
     * 是否拍平组件
     *
     * 默认为 false
     */
    flatten: boolean;
  }>;

type _Text = DefineComponent<_TextProps>;

/** 文本实例 */
type _TextInstance = InstanceType<_Text>;

export type {
  _Text as Text,
  _TextInstance as TextInstance,
  _TextProps as TextProps,
};

declare global {
  namespace UniHelper {
    /** 文本属性 */
    export type TextProps = _TextProps;
    /**
     * 文本
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/text.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Text = _Text;
    /** 文本实例 */
    export type TextInstance = _TextInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 文本
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/text.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    text: _Text;
  }
}

// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * 文本
       *
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/text.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      text: _TextProps;
    }
  }
}

// 3.4 <= Vue
declare module "vue" {
  interface IntrinsicElementAttributes {
    /**
     * 文本
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/text.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    /* @ts-expect-error Override. */
    text: _TextProps;
  }
}
