import type { DefineComponent } from "vue";
import type { CommonProps, UniEvent } from "./common";
import type {
  UniNestedPreScrollEvent,
  UniRefresherEvent,
  UniScrollEvent,
  UniScrollToLowerEvent,
  UniScrollToUpperEvent,
  UniStopNestedScrollEvent,
} from "./events";

/**
 * 可滚动视图容器
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/scroll-view.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _ScrollViewProps = CommonProps &
  Partial<{
    /**
     * 渲染模式（蒸汽模式已废弃）
     */
    type: "nested";
    /**
     * 滚动方向，可取值 none、all、horizontal、vertical，默认值vertical
     *
     * 默认为 "vertical"
     */
    direction: "none" | "all" | "horizontal" | "vertical";
    /**
     * 关联的滚动容器
     */
    associativeContainer: "nested-scroll-view";
    /**
     * 点击系统状态栏滚动条返回顶部，只支持竖向
     *
     * 默认为 false
     */
    enableBackToTop: boolean;
    /**
     * 是否开启回弹效果 优先级高于rebound
     *
     * 默认为 true
     */
    bounces: boolean;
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
     * 设置横向滚动条位置
     *
     * 默认为 0
     */
    scrollLeft: number;
    /**
     * 值应为某子元素id（id不能以数字开头）。设置哪个方向可滚动，则在哪个方向滚动到该元素起始位置
     */
    scrollIntoView: string;
    /**
     * 是否在设置滚动条位置时使用滚动动画，设置false没有滚动动画
     *
     * 默认为 false
     */
    scrollWithAnimation: boolean;
    /**
     * 开启下拉刷新，暂时不支持scroll-x = true横向刷新
     *
     * 默认为 false
     */
    refresherEnabled: boolean;
    /**
     * 设置下拉刷新阈值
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
    refresherTriggered: boolean;
    /**
     * 控制是否出现滚动条
     *
     * 默认为 true
     */
    showScrollbar: boolean;
    /**
     * 子元素是否开启嵌套滚动 将滚动事件与父元素协商处理
     *
     * 默认为 false
     */
    customNestedScroll: boolean;
    /**
     * 嵌套滚动子元素的id属性，不支持ref，scroll-view惯性滚动时会让对应id元素视图进行滚动，子元素滚动时会触发scroll-view的nestedprescroll事件，嵌套子元素需要设置custom-nested-scroll = true
     *
     * 默认为 ""
     */
    nestedScrollChild: string;
    /**
     * 控制默认下拉刷新样式 true 是下拉圆弧转圈 false 是悬浮圆弧转圈
     *
     * 默认为 false
     */
    androidOverscroll: boolean;
    /**
     * *(boolean)*开启 passive 特性，能优化一定的滚动性能
     */
    enablePassive: boolean;
    /**
     * *(boolean)*滑动减速速率控制, 仅在 iOS 下生效 (同时开启 enhanced 属性后生效)
     */
    fastDeceleration: boolean;
    /**
     * Android 平台是否允许拖动滚动条。
     *
     * 默认为 false
     */
    androidScrollbarDraggable: boolean;
    /**
     * Android 平台下拉刷新控件的前景色。
     */
    androidRefresherColor: string;
    /**
     * 是否允许横向滚动。已废弃，请改用 direction。
     *
     * 默认为 false
     */
    scrollX: boolean;
    /**
     * 是否允许纵向滚动。已废弃，请改用 direction。
     *
     * 默认为 true
     */
    scrollY: boolean;
    /**
     * 是否开启回弹效果。已废弃，请改用 bounces。
     *
     * 默认为 true
     */
    rebound: boolean;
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
    /**
     * 子元素开始滚动时触发, return true表示与子元素开启滚动协商 默认return false! event = {node}
     */
    onStartnestedscroll?: (event: UniEvent) => void;
    /**
     * 子元素滚动时触发，可执行event.consumed(x,y)告知子元素deltaX、deltaY各消耗多少。子元素将执行差值后的deltaX、deltaY滚动距离。不执行consumed(x,y)则表示父元素不消耗deltaX、deltaY。event = {deltaX, deltaY}
     */
    onNestedprescroll?: (event: UniNestedPreScrollEvent) => void;
    /**
     * 子元素滚动结束或意外终止时触发
     */
    onStopnestedscroll?: (event: UniStopNestedScrollEvent) => void;
    /**
     * *(eventhandle)*滑动开始事件 (同时开启 enhanced 属性后生效) detail { scrollTop, scrollLeft }
     */
    onDragstart?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*滑动事件 (同时开启 enhanced 属性后生效) detail { scrollTop, scrollLeft }
     */
    onDragging?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*滑动结束事件 (同时开启 enhanced 属性后生效) detail { scrollTop, scrollLeft, velocity }
     */
    onDragend?: (event: UniEvent) => void;
  }>;

type _ScrollView = DefineComponent<_ScrollViewProps>;

/** 可滚动视图容器实例 */
type _ScrollViewInstance = InstanceType<_ScrollView>;

export type {
  _ScrollView as ScrollView,
  _ScrollViewInstance as ScrollViewInstance,
  _ScrollViewProps as ScrollViewProps,
};

declare global {
  namespace UniHelper {
    /** 可滚动视图容器属性 */
    export type ScrollViewProps = _ScrollViewProps;
    /**
     * 可滚动视图容器
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/scroll-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type ScrollView = _ScrollView;
    /** 可滚动视图容器实例 */
    export type ScrollViewInstance = _ScrollViewInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 可滚动视图容器
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/scroll-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "scroll-view": _ScrollView;
  }
}
