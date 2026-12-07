import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-data-checkbox.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniDataCheckboxProps = CommonProps &
  Partial<{
    /**
     * 本地候选数据；数据项默认使用 text、value、disabled、disable、selected 字段
     *
     * 默认为 []
     */
    localdata?: any[];
    /**
     * uniCloud 数据库集合名称；设置后且未提供 localdata 时使用云端数据，需要 HBuilder 5.32 或更高版本并关联服务空间
     *
     * 默认为 ""
     */
    collection?: string;
    /**
     * 展示模式
     *
     * 默认为 "default"
     */
    mode?: string;
    /**
     * 是否启用多选
     *
     * 默认为 false
     */
    multiple?: boolean;
    /**
     * 当前值的兼容属性，推荐使用 v-model；组件更新时只触发 update:modelValue
     *
     * 默认为 ""
     */
    value?: any;
    /**
     * v-model 绑定值；单选为字符串或数字，多选为数组
     *
     * 默认为 ""
     */
    modelValue?: any;
    /**
     * 多选模式的最少选择数量
     *
     * 默认为 ""
     */
    min?: any;
    /**
     * 多选模式的最多选择数量
     *
     * 默认为 ""
     */
    max?: any;
    /**
     * 选中标记位置
     *
     * 默认为 "left"
     */
    icon?: string;
    /**
     * 云端数据为空时显示的文字；为空时使用跟随系统语言的内置文案
     *
     * 默认为 ""
     */
    emptyText?: string;
    /**
     * 自定义候选数据的文字字段和值字段
     *
     * 默认为 { text: 'text', value: 'value' }
     */
    map?: Record<string, any>;
    /**
     * 每个选项外层容器的自定义样式类
     *
     * 默认为 ""
     */
    labelClass?: string;
    /**
     * 每个选项文字的自定义样式类
     *
     * 默认为 ""
     */
    textClass?: string;
    /**
     * 左侧单选或复选控件的自定义样式类
     *
     * 默认为 ""
     */
    checkboxClass?: string;
    /**
     * 已选项外层容器的自定义样式类
     *
     * 默认为 ""
     */
    labelSelectedClass?: string;
    /**
     * 已选项文字的自定义样式类
     *
     * 默认为 ""
     */
    textSelectedClass?: string;
    /**
     * 已选单选或复选控件的自定义样式类
     *
     * 默认为 ""
     */
    checkboxSelectedClass?: string;
    /**
     * icon 为 right 时右侧选中标记的自定义样式类
     *
     * 默认为 ""
     */
    iconClass?: string;
    /**
     * 云端数据为空或加载失败提示文字的自定义样式类
     *
     * 默认为 ""
     */
    emptyTextClass?: string;
    /**
     * 是否禁用全部选项
     *
     * 默认为 false
     */
    disabled?: boolean;
    /**
     * 触发 change 事件
     */
    onChange?: (event: any) => void;
  }>;
type _UniDataCheckbox = DefineComponent<_UniDataCheckboxProps>;
/** UniDataCheckbox 实例 */
type _UniDataCheckboxInstance = InstanceType<_UniDataCheckbox>;

export type {
  _UniDataCheckbox as UniDataCheckbox,
  _UniDataCheckboxInstance as UniDataCheckboxInstance,
  _UniDataCheckboxProps as UniDataCheckboxProps,
};

declare global {
  namespace UniHelper {
    /** UniDataCheckbox 属性 */
    export type UniDataCheckboxProps = _UniDataCheckboxProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-data-checkbox.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniDataCheckbox = _UniDataCheckbox;
    /** UniDataCheckbox 实例 */
    export type UniDataCheckboxInstance = _UniDataCheckboxInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-data-checkbox.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-data-checkbox": _UniDataCheckbox;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-data-checkbox.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-data-checkbox": _UniDataCheckboxProps;
    }
  }
}
