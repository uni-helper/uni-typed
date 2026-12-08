import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";
import type {
  UniRefresherEvent,
  UniScrollEvent,
  UniScrollToLowerEvent,
  UniScrollToUpperEvent,
} from "./events";

/**
 * 列表组件
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/list-view.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _ListViewProps = CommonProps &
  Partial<{
    /**
     * 滚动方向，可取值 none、horizontal、vertical，默认值vertical。注：iOS 平台仅支持vertical
     *
     * 默认为 "vertical"
     */
    direction: "none" | "horizontal" | "vertical";
    /**
     * 关联的滚动容器
     *
     * 默认为 ""
     */
    associativeContainer: "nested-scroll-view";
    /**
     * 控制是否回弹效果 优先级高于rebound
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
     * 设置横向滚动条位置
     *
     * 默认为 0
     */
    scrollLeft: number;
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
     * *(Array)*长度为 4 的数组，按 top、right、bottom、left 顺序指定内边距
     */
    padding: any[];
    /**
     * Android 平台下拉刷新控件的前景色。
     */
    androidRefresherColor: string;
    /**
     * Android 平台是否允许拖动滚动条。
     *
     * 默认为 false
     */
    androidScrollbarDraggable: boolean | string;
    /**
     * 是否启用滚动锚定。
     *
     * 默认为 false
     */
    scrollAnchoring: boolean | string;
    /**
     * 是否在初始化时滚动到底部。
     *
     * 默认为 false
     */
    initialScrollBottom: boolean | string;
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

type _ListView = DefineComponent<_ListViewProps>;

/** 列表组件实例 */
type _ListViewInstance = InstanceType<_ListView>;

export type {
  _ListView as ListView,
  _ListViewInstance as ListViewInstance,
  _ListViewProps as ListViewProps,
};

declare global {
  namespace UniHelper {
    /** 列表组件属性 */
    export type ListViewProps = _ListViewProps;
    /**
     * 列表组件
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/list-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type ListView = _ListView;
    /** 列表组件实例 */
    export type ListViewInstance = _ListViewInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 列表组件
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/list-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "list-view": _ListView;
  }
}
