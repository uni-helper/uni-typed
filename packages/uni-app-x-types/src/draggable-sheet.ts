import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/draggable-sheet.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _DraggableSheetProps = CommonProps &
  Partial<{
    /**
     * 初始时占父容器的比例。
     */
    initialChildSize: number;
    /**
     * 最小时占父容器的比例。
     */
    minChildSize: number;
    /**
     * 最大时占父容器的比例。
     */
    maxChildSize: number;
    /**
     * 拖拽后是否自动对齐关键点。
     */
    snap: boolean;
    /**
     * 拖拽后对齐的关键点，无需包含最小和最大值。
     */
    snapSizes: number[];
  }>;

type _DraggableSheet = DefineComponent<_DraggableSheetProps>;

/** DraggableSheet 实例 */
type _DraggableSheetInstance = InstanceType<_DraggableSheet>;

export type {
  _DraggableSheet as DraggableSheet,
  _DraggableSheetInstance as DraggableSheetInstance,
  _DraggableSheetProps as DraggableSheetProps,
};

declare global {
  namespace UniHelper {
    /** DraggableSheet 属性 */
    export type DraggableSheetProps = _DraggableSheetProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/draggable-sheet.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type DraggableSheet = _DraggableSheet;
    /** DraggableSheet 实例 */
    export type DraggableSheetInstance = _DraggableSheetInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/draggable-sheet.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "draggable-sheet": _DraggableSheet;
  }
}
