import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 广告
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/ad.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _AdProps = CommonProps &
  Partial<{
    /**
     * 广告位id，在uniAD官网申请广告位。
     */
    adpid: string;
    /**
     * 广告单元id，可在 小程序管理后台 的流量主模块新建。
     */
    unitId: string;
    /**
     * 广告自动刷新的间隔时间，单位为秒，参数值必须大于等于30（该参数不传入时 Banner 广告不会自动刷新）。
     */
    adIntervals: number;
    /**
     * 广告类型，默认为展示banner，可通过设置该属性为 video 展示视频广告, grid 为格子广告。
     */
    adType: string;
    /**
     */
    adTheme: string;
    /**
     * 所在列表行的索引，供回收和复用事件使用。
     *
     * 默认为 -1。
     */
    index: number;
  }>;

type _Ad = DefineComponent<_AdProps>;

/** 广告实例 */
type _AdInstance = InstanceType<_Ad>;

export type { _Ad as Ad, _AdInstance as AdInstance, _AdProps as AdProps };

declare global {
  namespace UniHelper {
    /** 广告属性 */
    export type AdProps = _AdProps;
    /**
     * 广告
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/ad.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Ad = _Ad;
    /** 广告实例 */
    export type AdInstance = _AdInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 广告
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/ad.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    ad: _Ad;
  }
}
