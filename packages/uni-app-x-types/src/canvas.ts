import type { DefineComponent } from "vue";
import type { CommonProps, UniEvent } from "./common";

/**
 * 画布
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/canvas.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _CanvasProps = CommonProps &
  Partial<{
    /**
     * *(string)*指定 canvas 类型，支持 2d (2.9.0) 和 webgl (2.7.0)
     */
    type: string;
    /**
     * *(string)*canvas 组件的唯一标识符，若指定了 type 则无需再指定该属性
     */
    canvasId: string;
    /**
     * *(boolean)*当在 canvas 中移动时且有绑定手势事件时，禁止屏幕滚动以及下拉刷新
     */
    disableScroll: boolean;
    /**
     *
     * 默认为 0
     */
    width: number;
    /**
     *
     * 默认为 0
     */
    height: number;
    /**
     * *(eventhandle)*手指触摸动作开始
     */
    onTouchstart?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*手指触摸后移动
     */
    onTouchmove?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*手指触摸动作结束
     */
    onTouchend?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*手指触摸动作被打断，如来电提醒，弹窗
     */
    onTouchcancel?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*手指长按 500ms 之后触发，触发了长按事件后进行移动不会触发屏幕的滚动
     */
    onLongtap?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*当发生错误时触发 error 事件，detail = {errMsg}
     */
    onError?: (event: UniEvent) => void;
  }>;

type _Canvas = DefineComponent<_CanvasProps>;

/** 画布实例 */
type _CanvasInstance = InstanceType<_Canvas>;

export type {
  _Canvas as Canvas,
  _CanvasInstance as CanvasInstance,
  _CanvasProps as CanvasProps,
};

declare global {
  namespace UniHelper {
    /** 画布属性 */
    export type CanvasProps = _CanvasProps;
    /**
     * 画布
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/canvas.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Canvas = _Canvas;
    /** 画布实例 */
    export type CanvasInstance = _CanvasInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 画布
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/canvas.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    canvas: _Canvas;
  }
}

// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * 画布
       *
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/canvas.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      canvas: _CanvasProps;
    }
  }
}

// 3.4 <= Vue
declare module "vue" {
  interface IntrinsicElementAttributes {
    /**
     * 画布
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/canvas.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    /* @ts-expect-error Override. */
    canvas: _CanvasProps;
  }
}
