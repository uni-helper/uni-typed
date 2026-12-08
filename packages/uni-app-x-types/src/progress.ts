import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";
import type { UniProgressActiveendEvent } from "./events";

/**
 * 进度条
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/progress.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _ProgressProps = CommonProps &
  Partial<{
    /**
     * 进度增加1%所需毫秒数
     *
     * 默认为 30
     */
    duration: number;
    /**
     * 进度百分比
     *
     * 默认为 0
     */
    percent: number;
    /**
     * 是否显示进度条值
     *
     * 默认为 false
     */
    showInfo: boolean;
    /**
     * 进度条圆角
     *
     * 默认为 0
     */
    borderRadius: number;
    /**
     * 进度条字体大小
     *
     * 默认为 12
     */
    fontSize: number;
    /**
     * 进度条宽度
     *
     * 默认为 3
     */
    strokeWidth: number;
    /**
     * 已选择的进度条的颜色
     *
     * 默认为 "#09BB07"
     */
    activeColor: string;
    /**
     * 未选择的进度条的颜色
     *
     * 默认为 "#EBEBEB"
     */
    backgroundColor: string;
    /**
     * 是否启用动画
     *
     * 默认为 false
     */
    active: boolean;
    /**
     * 动画模式
     *
     * 默认为 "backwards"
     */
    activeMode: "backwards" | "forwards";
    /**
     * 进度条颜色。已废弃，请改用 activeColor。
     */
    color: string;
    /**
     * 动画完成事件
     */
    onActiveend?: (event: UniProgressActiveendEvent) => void;
  }>;

type _Progress = DefineComponent<_ProgressProps>;

/** 进度条实例 */
type _ProgressInstance = InstanceType<_Progress>;

export type {
  _Progress as Progress,
  _ProgressInstance as ProgressInstance,
  _ProgressProps as ProgressProps,
};

declare global {
  namespace UniHelper {
    /** 进度条属性 */
    export type ProgressProps = _ProgressProps;
    /**
     * 进度条
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/progress.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Progress = _Progress;
    /** 进度条实例 */
    export type ProgressInstance = _ProgressInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 进度条
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/progress.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    progress: _Progress;
  }
}

// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * 进度条
       *
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/progress.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      progress: _ProgressProps;
    }
  }
}

// 3.4 <= Vue
declare module "vue" {
  interface IntrinsicElementAttributes {
    /**
     * 进度条
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/progress.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    /* @ts-expect-error Override. */
    progress: _ProgressProps;
  }
}
