import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 加载组件。利用系统GPU进行加速渲染，不受主线程繁忙影响。
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/loading.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _LoadingProps = CommonProps &
  Partial<{
    /**
     * 是否暂停动画
     *
     * 默认为 false
     */
    paused: boolean;
    /**
     * 是否加粗线条
     *
     * 默认为 false
     */
    bold: boolean;
    /**
     * iOS是否采用系统雪花状样式
     *
     * 默认为 false
     */
    iosSpinner: boolean;
  }>;

type _Loading = DefineComponent<_LoadingProps>;

/** 加载组件。利用系统GPU进行加速渲染，不受主线程繁忙影响。实例 */
type _LoadingInstance = InstanceType<_Loading>;

export type {
  _Loading as Loading,
  _LoadingInstance as LoadingInstance,
  _LoadingProps as LoadingProps,
};

declare global {
  namespace UniHelper {
    /** 加载组件。利用系统GPU进行加速渲染，不受主线程繁忙影响。属性 */
    export type LoadingProps = _LoadingProps;
    /**
     * 加载组件。利用系统GPU进行加速渲染，不受主线程繁忙影响。
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/loading.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Loading = _Loading;
    /** 加载组件。利用系统GPU进行加速渲染，不受主线程繁忙影响。实例 */
    export type LoadingInstance = _LoadingInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 加载组件。利用系统GPU进行加速渲染，不受主线程繁忙影响。
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/loading.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    loading: _Loading;
  }
}
