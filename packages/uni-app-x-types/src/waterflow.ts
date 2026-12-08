import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";
import type {
  UniRefresherEvent,
  UniScrollEvent,
  UniScrollToLowerEvent,
  UniScrollToUpperEvent,
} from "./events";

/**
 * 瀑布流组件
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/waterflow.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _WaterflowProps = CommonProps &
  Partial<{
    /**
     * 交叉轴元素数量
     *
     * 默认为 2
     */
    crossAxisCount: number | string;
    /**
     * 主轴方向间隔
     *
     * 默认为 0
     */
    mainAxisGap: number | string;
    /**
     * 交叉轴方向间隔
     *
     * 默认为 0
     */
    crossAxisGap: number | string;
    /**
     * flow-item交叉轴方向最大尺寸
     *
     * 默认为 0
     */
    maxCrossAxisExtent: number | string;
    /**
     * 长度为 4 的数组，按 top、right、bottom、left 顺序指定内边距。蒸汽模式已废弃此属性，推荐使用 css padding 属性
     *
     * 默认为 \[0,0,0,0\]
     */
    padding: any[];
    /**
     * 关联的滚动容器
     */
    associativeContainer: "nested-scroll-view";
    /**
     * 控制是否回弹效果
     *
     * 默认为 true
     */
    bounces: boolean | string;
    /**
     * 距顶部/左边多远时（单位px），触发 scrolltoupper 事件
     *
     * 默认为 50
     */
    upperThreshold: number;
    /**
     * 距底部/右边多远时（单位px），触发 scrolltolower 事件
     *
     * 默认为 50
     */
    lowerThreshold: number;
    /**
     * 设置竖向滚动条位置
     *
     * 默认为 0
     */
    scrollTop: number;
    /**
     * 控制是否出现滚动条
     *
     * 默认为 true
     */
    showScrollbar: boolean | string;
    /**
     * 值应为某子元素id（id不能以数字开头）。设置哪个方向可滚动，则在哪个方向滚动到该元素起始位置
     */
    scrollIntoView: string;
    /**
     * 是否在设置滚动条位置时使用滚动动画，设置false没有滚动动画
     *
     * 默认为 false
     */
    scrollWithAnimation: boolean | string;
    /**
     * 开启下拉刷新，暂时不支持scroll-x = true横向刷新
     *
     * 默认为 false
     */
    refresherEnabled: boolean | string;
    /**
     * 设置下拉刷新阈值, 仅 refresher-default-style = 'none' 自定义样式下生效
     *
     * 默认为 45
     */
    refresherThreshold: number;
    /**
     * 设置下拉最大拖拽距离（单位px），默认是下拉刷新控件高度的2.5倍
     */
    refresherMaxDragDistance: number;
    /**
     * 设置下拉刷新默认样式，支持设置 black | white | none， none 表示不使用默认样式
     *
     * 默认为 "black"
     */
    refresherDefaultStyle: "black" | "white" | "none";
    /**
     * 设置下拉刷新区域背景颜色，默认透明
     *
     * 默认为 "transparent"
     */
    refresherBackground: string;
    /**
     * 设置当前下拉刷新状态，true 表示下拉刷新已经被触发，false 表示下拉刷新未被触发
     *
     * 默认为 false
     */
    refresherTriggered: boolean | string;
    /**
     * iOS点击顶部状态栏滚动条返回顶部，只支持竖向
     *
     * 默认为 false
     */
    enableBackToTop: boolean | string;
    /**
     * 子元素是否开启嵌套滚动 将滚动事件与父元素协商处理
     *
     * 默认为 false
     */
    customNestedScroll: boolean | string;
    /**
     * 控制默认下拉刷新样式 true 是下拉圆弧转圈 false 是悬浮圆弧转圈
     *
     * 默认为 false
     */
    androidOverscroll: boolean | string;
    /**
     * Android 平台下拉刷新控件的前景色。
     */
    androidRefresherColor: string;
    scrollLeft: number;
    /**
     * 下拉刷新控件被下拉
     */
    onRefresherpulling?: (event: UniRefresherEvent) => void;
    /**
     * 下拉刷新被触发
     */
    onRefresherrefresh?: (event: UniRefresherEvent) => void;
    /**
     * 下拉刷新被复位
     */
    onRefresherrestore?: (event: UniRefresherEvent) => void;
    /**
     * 下拉刷新被中止
     */
    onRefresherabort?: (event: UniRefresherEvent) => void;
    /**
     * 滚动到顶部/左边，会触发 scrolltoupper 事件
     */
    onScrolltoupper?: (event: UniScrollToUpperEvent) => void;
    /**
     * 滚动到底部/右边，会触发 scrolltolower 事件
     */
    onScrolltolower?: (event: UniScrollToLowerEvent) => void;
    /**
     * 滚动时触发，event.detail = {scrollLeft, scrollTop, scrollHeight, scrollWidth, deltaX, deltaY}
     */
    onScroll?: (event: UniScrollEvent) => void;
    /**
     * 滚动结束时触发，event.detail = {scrollLeft, scrollTop, scrollHeight, scrollWidth, deltaX, deltaY}
     */
    onScrollend?: (event: UniScrollEvent) => void;
  }>;

type _Waterflow = DefineComponent<_WaterflowProps>;

/** 瀑布流组件实例 */
type _WaterflowInstance = InstanceType<_Waterflow>;

export type {
  _Waterflow as Waterflow,
  _WaterflowInstance as WaterflowInstance,
  _WaterflowProps as WaterflowProps,
};

declare global {
  namespace UniHelper {
    /** 瀑布流组件属性 */
    export type WaterflowProps = _WaterflowProps;
    /**
     * 瀑布流组件
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/waterflow.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Waterflow = _Waterflow;
    /** 瀑布流组件实例 */
    export type WaterflowInstance = _WaterflowInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 瀑布流组件
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/waterflow.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    waterflow: _Waterflow;
  }
}
