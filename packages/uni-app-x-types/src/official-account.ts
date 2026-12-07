import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/official-account.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _OfficialAccountProps = CommonProps;

type _OfficialAccount = DefineComponent<_OfficialAccountProps>;

/** OfficialAccount 实例 */
type _OfficialAccountInstance = InstanceType<_OfficialAccount>;

export type {
  _OfficialAccount as OfficialAccount,
  _OfficialAccountInstance as OfficialAccountInstance,
  _OfficialAccountProps as OfficialAccountProps,
};

declare global {
  namespace UniHelper {
    /** OfficialAccount 属性 */
    export type OfficialAccountProps = _OfficialAccountProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/official-account.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type OfficialAccount = _OfficialAccount;
    /** OfficialAccount 实例 */
    export type OfficialAccountInstance = _OfficialAccountInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/official-account.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "official-account": _OfficialAccount;
  }
}
