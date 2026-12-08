import type { DefineComponent } from "vue";
import type { CommonProps, UniEvent } from "./common";
import type {
  UniWebViewContentHeightChangeEvent,
  UniWebViewDidTerminateEvent,
  UniWebViewDownloadEvent,
  UniWebViewErrorEvent,
  UniWebViewLoadEvent,
  UniWebViewLoadingEvent,
  UniWebViewMessageEvent,
} from "./events";

/**
 * 承载网页的容器
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/web-view.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _WebViewProps = CommonProps &
  Partial<{
    /**
     * webview 指向网页的链接
     */
    src: string | null;
    /**
     * 用于为 iframe 指定其特征策略
     */
    allow: string;
    /**
     * 该属性对呈现在 iframe 框架中的内容启用一些额外的限制条件。
     */
    sandbox: string;
    /**
     * 是否铺满整个页面，默认值：true。
     */
    fullscreen: boolean;
    /**
     * webview 网络地址页面加载进度条样式
     *
     * 默认为 {"progress":{"color":"#00FF00"}}
     */
    webviewStyles: Record<string, any>;
    /**
     * 设置是否显示横向滚动条
     *
     * 默认为 true
     */
    horizontalScrollBarAccess: boolean;
    /**
     * 设置是否显示纵向滚动条
     *
     * 默认为 true
     */
    verticalScrollBarAccess: boolean;
    /**
     * 设置是否开启回弹效果
     *
     * 默认为 true
     */
    bounces: boolean;
    /**
     * 设置嵌套滚动方向
     *
     * 默认为 "all"
     */
    androidNestedScroll: "all" | "vertical" | "horizontal" | "none";
    /**
     * 设置是否禁用文本选择时弹出的系统菜单
     *
     * 默认为 false
     */
    disableUserSelectMenu: boolean;
    /**
     * 设置是否允许内联播放(禁止使用系统播放器全屏播放)
     *
     * 默认为 false
     */
    iosAllowsInlineMediaPlayback: boolean;
    /**
     * webview 的背景颜色。
     */
    color: string;
    /**
     * 是否隐藏 iOS 网页输入时键盘上方的表单辅助栏。
     *
     * 默认为 false
     */
    iosHideInputAccessoryView: boolean;
    /**
     *
     * 默认为 true
     */
    darkMode: boolean;
    /**
     * 网页向应用 postMessage 时触发。e.detail = { data }
     */
    onMessage?: (event: UniWebViewMessageEvent) => void;
    /**
     * 网页加载错误时触发。e.detail = { errSubject, errCode, errMsg, url, fullUrl, src }
     */
    onError?: (event: UniWebViewErrorEvent) => void;
    /**
     * 网页加载完成后触发。e.detail = { url, src }
     */
    onLoad?: (event: UniWebViewLoadEvent) => void;
    /**
     * 网页开始加载时触发。e.detail = { url, src }
     */
    onLoading?: (event: UniWebViewLoadingEvent) => void;
    /**
     * 点击网页中可下载链接时触发。e.detail = { url, userAgent, contentDisposition, mimetype, contentLength }
     */
    onDownload?: (event: UniWebViewDownloadEvent) => void;
    /**
     * 网页内容高度变化时触发。e.detail = { height }
     */
    onContentheightchange?: (event: UniWebViewContentHeightChangeEvent) => void;
    /**
     * 检测到web-view压后台再回来出现白屏时触发
     */
    onDidterminate?: (event: UniWebViewDidTerminateEvent) => void;
    onOnWebViewServiceMessage?: (event: UniEvent) => void;
  }>;

type _WebView = DefineComponent<_WebViewProps>;

/** 承载网页的容器实例 */
type _WebViewInstance = InstanceType<_WebView>;

export type {
  _WebView as WebView,
  _WebViewInstance as WebViewInstance,
  _WebViewProps as WebViewProps,
};

declare global {
  namespace UniHelper {
    /** 承载网页的容器属性 */
    export type WebViewProps = _WebViewProps;
    /**
     * 承载网页的容器
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/web-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type WebView = _WebView;
    /** 承载网页的容器实例 */
    export type WebViewInstance = _WebViewInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 承载网页的容器
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/web-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "web-view": _WebView;
  }
}
