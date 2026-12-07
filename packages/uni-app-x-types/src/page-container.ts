import type { DefineComponent } from "vue";
import type { CommonProps, UniEvent } from "./common";
import type { UniPointerEvent } from "./events";

/**
 * 页面容器组件。用于创建弹出层，支持拦截返回操作
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/page-container.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _PageContainerProps = CommonProps &
  Partial<{
    /**
     * 是否显示容器组件
     *
     * 默认为 false
     */
    show: boolean;
    /**
     * 动画时长，单位毫秒
     *
     * 默认为 300
     */
    duration: number;
    /**
     * z-index 层级
     *
     * 默认为 100
     */
    zIndex: number;
    /**
     * 是否显示遮罩层
     *
     * 默认为 true
     */
    overlay: boolean;
    /**
     * 是否显示圆角
     *
     * 默认为 false
     */
    round: boolean;
    /**
     * 弹出位置
     *
     * 默认为 "bottom"
     */
    position: "top" | "left" | "bottom" | "right" | "center";
    /**
     * 是否在下滑一段距离后关闭
     *
     * 默认为 false
     */
    closeOnSlideDown: boolean;
    /**
     * 自定义遮罩层样式
     */
    overlayStyle: string;
    /**
     * 自定义弹出层样式
     */
    customStyle: string;
    /**
     * *(eventhandle)*进入前触发
     */
    onBeforeenter?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*进入中触发
     */
    onEnter?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*进入后触发
     */
    onAfterenter?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*离开前触发
     */
    onBeforeleave?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*离开中触发
     */
    onLeave?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*离开后触发
     */
    onAfterleave?: (event: UniEvent) => void;
    /**
     * 点击遮罩层时触发
     */
    onClickoverlay?: (event: UniPointerEvent) => void;
  }>;

type _PageContainer = DefineComponent<_PageContainerProps>;

/** 页面容器组件。用于创建弹出层，支持拦截返回操作实例 */
type _PageContainerInstance = InstanceType<_PageContainer>;

export type {
  _PageContainer as PageContainer,
  _PageContainerInstance as PageContainerInstance,
  _PageContainerProps as PageContainerProps,
};

declare global {
  namespace UniHelper {
    /** 页面容器组件。用于创建弹出层，支持拦截返回操作属性 */
    export type PageContainerProps = _PageContainerProps;
    /**
     * 页面容器组件。用于创建弹出层，支持拦截返回操作
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/page-container.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type PageContainer = _PageContainer;
    /** 页面容器组件。用于创建弹出层，支持拦截返回操作实例 */
    export type PageContainerInstance = _PageContainerInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 页面容器组件。用于创建弹出层，支持拦截返回操作
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/page-container.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "page-container": _PageContainer;
  }
}
