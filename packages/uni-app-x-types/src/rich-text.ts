import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";
import type { UniRichTextItemClickEvent } from "./events";

/**
 * 富文本。可渲染文字样式、图片、超链接。支持部分HTML标签
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/rich-text.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _RichTextProps = CommonProps &
  Partial<{
    /**
     * 节点列表/HTML String
     */
    nodes: any;
    /**
     * 文本是否可选。已废弃，请改用 userSelect。
     *
     * 默认为 false
     */
    selectable: boolean;
    /**
     * 文本是否可选。该属性会使节点显示为 block。
     *
     * 默认为 false
     */
    userSelect: boolean;
    /**
     * 渲染模式
     *
     * 默认为 "web"
     */
    mode: "web" | "native";
    /**
     * 选择区域高亮手柄颜色
     *
     * 默认为 "#4285F4FF"
     */
    selectionHandleColor: string;
    /**
     * 选择区域高亮背景颜色
     *
     * 默认为 "#33B5E566"
     */
    selectionBackgroundColor: string;
    /**
     * 内容点击事件
     */
    onItemclick?: (event: UniRichTextItemClickEvent) => void;
  }>;

type _RichText = DefineComponent<_RichTextProps>;

/** 富文本。可渲染文字样式、图片、超链接。支持部分HTML标签实例 */
type _RichTextInstance = InstanceType<_RichText>;

export type {
  _RichText as RichText,
  _RichTextInstance as RichTextInstance,
  _RichTextProps as RichTextProps,
};

declare global {
  namespace UniHelper {
    /** 富文本。可渲染文字样式、图片、超链接。支持部分HTML标签属性 */
    export type RichTextProps = _RichTextProps;
    /**
     * 富文本。可渲染文字样式、图片、超链接。支持部分HTML标签
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/rich-text.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type RichText = _RichText;
    /** 富文本。可渲染文字样式、图片、超链接。支持部分HTML标签实例 */
    export type RichTextInstance = _RichTextInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 富文本。可渲染文字样式、图片、超链接。支持部分HTML标签
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/rich-text.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "rich-text": _RichText;
  }
}
