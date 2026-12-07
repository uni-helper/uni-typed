import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/snapshot.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _SnapshotProps = CommonProps;

type _Snapshot = DefineComponent<_SnapshotProps>;

/** Snapshot 实例 */
type _SnapshotInstance = InstanceType<_Snapshot>;

export type {
  _Snapshot as Snapshot,
  _SnapshotInstance as SnapshotInstance,
  _SnapshotProps as SnapshotProps,
};

declare global {
  namespace UniHelper {
    /** Snapshot 属性 */
    export type SnapshotProps = _SnapshotProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/snapshot.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Snapshot = _Snapshot;
    /** Snapshot 实例 */
    export type SnapshotInstance = _SnapshotInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/snapshot.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    snapshot: _Snapshot;
  }
}
