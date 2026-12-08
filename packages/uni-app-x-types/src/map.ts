import type { DefineComponent } from "vue";
import type { CommonProps, UniEvent } from "./common";
import type {
  UniMapAnchorPointTapEvent,
  UniMapControlTapEvent,
  UniMapMarkerTapEvent,
  UniMapPoiTapEvent,
  UniMapRegionChangeEvent,
  UniMapTapEvent,
  UniMapUpdatedEvent,
} from "./events";

/**
 * 地图
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/map.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _MapProps = CommonProps &
  Partial<{
    /**
     * 中心经度
     *
     * 默认为 0
     */
    longitude: number;
    /**
     * 中心纬度
     *
     * 默认为 0
     */
    latitude: number;
    /**
     * 缩放级别，web端取值范围为5-18 , app端取值范围为3-20
     *
     * 默认为 16
     */
    scale: number;
    /**
     * 最小缩放级别
     *
     * 默认为 3
     */
    minScale: number;
    /**
     * 最大缩放级别
     *
     * 默认为 20
     */
    maxScale: number;
    /**
     * 个性化地图（如实现地图暗黑模式）
     *
     * 默认为 "1"
     */
    layerStyle: string;
    /**
     * 标记点
     */
    markers: any[] | null;
    /**
     * 即将移除，请使用 markers
     */
    covers: any[];
    /**
     * 路线
     */
    polyline: any[] | null;
    /**
     * 多边形
     */
    polygons: any[] | null;
    /**
     * 圆
     */
    circles: any[] | null;
    /**
     * 控件
     */
    controls: any[] | null;
    /**
     * 缩放视野以包含所有给定的坐标点
     */
    includePoints: any[] | null;
    /**
     * 显示带有方向的当前定位点
     *
     * 默认为 false
     */
    showLocation: boolean;
    /**
     * 是否显示3D楼块
     *
     * 默认为 false
     */
    enable3D: boolean;
    /**
     * 是否显示指南针
     *
     * 默认为 false
     */
    showCompass: boolean;
    /**
     * 是否支持缩放
     *
     * 默认为 true
     */
    enableZoom: boolean;
    /**
     * 是否支持拖动
     *
     * 默认为 true
     */
    enableScroll: boolean;
    /**
     * 是否支持旋转
     *
     * 默认为 true
     */
    enableRotate: boolean;
    /**
     * 旋转角度(范围0-360)地图正北和设备 y 轴角度的夹角
     *
     * 默认为 0
     */
    rotate: number;
    /**
     * 倾斜角度，范围 0 ~ 40 , 关于 z 轴的倾角
     *
     * 默认为 0
     */
    skew: number;
    /**
     * 是否开启俯视（是否开启手势修改倾斜角度）
     *
     * 默认为 false
     */
    enableOverlooking: boolean;
    /**
     * 是否开启卫星图
     *
     * 默认为 false
     */
    enableSatellite: boolean;
    /**
     * 是否开启实时路况
     *
     * 默认为 false
     */
    enableTraffic: boolean;
    /**
     * 是否展示 POI 点
     *
     * 默认为 true
     */
    enablePoi: boolean;
    /**
     * 是否展示建筑物
     *
     * 默认为 false
     */
    enableBuilding: boolean;
    /**
     * 是否展示室内地图
     *
     * 默认为 false
     */
    enableIndoorMap: boolean;
    /**
     * *(string)*地图能力【个性化地图】使用的key，不支持动态修改
     */
    subkey: string;
    /**
     * *(boolean)*显示比例尺，工具暂不支持
     */
    showScale: boolean;
    /**
     * *(boolean)*开启最大俯视角，俯视角度从 45 度拓展到 75 度
     */
    enableAutoMaxOverlooking: boolean;
    /**
     * *(object)*配置项
     */
    setting: Record<string, any>;
    /**
     * 地图主题。可选值：satellite、normal。
     *
     * 默认为 "normal"
     */
    theme: string;
    /**
     * 点击标记点时触发
     */
    onMarkertap?: (event: UniMapMarkerTapEvent) => void;
    /**
     * 点击标记点对应的气泡时触发
     */
    onCallouttap?: (event: UniEvent) => void;
    /**
     * 点击控件时触发
     */
    onControltap?: (event: UniMapControlTapEvent) => void;
    /**
     * 视野发生变化时触发
     */
    onRegionchange?: (event: UniMapRegionChangeEvent) => void;
    /**
     * 在地图渲染更新完成时触发
     */
    onUpdated?: (event: UniMapUpdatedEvent) => void;
    /**
     * 点击地图时触发
     */
    onTap?: (event: UniMapTapEvent) => void;
    /**
     * 点击定位标时触发
     */
    onAnchorpointtap?: (event: UniMapAnchorPointTapEvent) => void;
    /**
     * 点击地图poi点时触发
     */
    onPoitap?: (event: UniMapPoiTapEvent) => void;
    /**
     * *(eventhandle)*点击label时触发，e.detail = {markerId}
     */
    onLabeltap?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*点击地图路线时触发，e.detail = {longitude, latitude}
     */
    onPolylinetap?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*地图能力生效时触发，e.detail = {ability, errCode, errMsg}
     */
    onAbilitysuccess?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*地图能力失败时触发，e.detail = {ability, errCode, errMsg}
     */
    onAbilityfail?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*地图鉴权结果成功时触发，e.detail = {errCode, errMsg}
     */
    onAuthsuccess?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*MapContext.moveAlong 插值动画时触发。e.detail = {markerId, longitude, latitude, animationStatus: "interpolating"}
     */
    onInterpolatepoint?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*组件错误时触发，例如创建或鉴权失败，e.detail = {longitude, latitude}
     */
    onError?: (event: UniEvent) => void;
  }>;

type _Map = DefineComponent<_MapProps>;

/** 地图实例 */
type _MapInstance = InstanceType<_Map>;

export type { _Map as Map, _MapInstance as MapInstance, _MapProps as MapProps };

declare global {
  namespace UniHelper {
    /** 地图属性 */
    export type MapProps = _MapProps;
    /**
     * 地图
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/map.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Map = _Map;
    /** 地图实例 */
    export type MapInstance = _MapInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 地图
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/map.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    map: _Map;
  }
}

// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * 地图
       *
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/map.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      map: _MapProps;
    }
  }
}

// 3.4 <= Vue
declare module "vue" {
  interface IntrinsicElementAttributes {
    /**
     * 地图
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/map.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    /* @ts-expect-error Override. */
    map: _MapProps;
  }
}
