import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-calendar-view.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniCalendarViewProps = CommonProps &
  Partial<{
    /**
     * 选中日期，格式 YYYY-MM-DD，支持 v-model 双向绑定
     *
     * 默认为 ""
     */
    modelValue?: string;
    /**
     * 初始显示的月份，格式 YYYY-MM 或 YYYY-MM-DD；为空时依次取 modelValue 所在月份、当前月份
     *
     * 默认为 ""
     */
    date?: string;
    /**
     * 可选的最小日期，格式 YYYY-MM-DD，早于该日期的日期不可点击
     *
     * 默认为 ""
     */
    minDate?: string;
    /**
     * 可选的最大日期，格式 YYYY-MM-DD，晚于该日期的日期不可点击
     *
     * 默认为 ""
     */
    maxDate?: string;
    /**
     * 节假日日期列表，格式 YYYY-MM-DD，命中的日期会高亮显示
     *
     * 默认为 []
     */
    holidays?: string[];
    /**
     * 语言标识，如 zh-Hans、zh-Hant、en、fr、ja 等；为空时跟随系统语言
     *
     * 默认为 ""
     */
    locale?: string;
    /**
     * 一周的起始日，0 为周日、1 为周一，以此类推；-1 表示按语言自动适配
     *
     * 默认为 -1
     */
    weekStart?: number;
    /**
     * 日期附加文字列表，用于在日期数字上方、下方显示自定义文字，如农历、节日、入住/离店等；组件内部按日期建立一次索引，切换月份时不会重复构建；数据量很大时建议只传当前显示月份前后各一个月的数据，并整体替换数组以触发刷新
     *
     * 默认为 []
     */
    dayExtras?: any[];
    /**
     * 年月标题的自定义样式类
     *
     * 默认为 ""
     */
    yearMonthClass?: any;
    /**
     * 年月标题左右箭头的自定义样式类
     *
     * 默认为 ""
     */
    yearMonthArrowClass?: any;
    /**
     * 星期标题行容器的自定义样式类
     *
     * 默认为 ""
     */
    weekClass?: any;
    /**
     * 星期标题项的自定义样式类
     *
     * 默认为 ""
     */
    weekItemClass?: any;
    /**
     * 日期单元格的自定义样式类，作用于所有日期
     *
     * 默认为 ""
     */
    dayClass?: any;
    /**
     * 选中日期的自定义样式类，用于覆盖默认选中样式
     *
     * 默认为 ""
     */
    daySelectedClass?: any;
    /**
     * 今天日期的自定义样式类，用于覆盖默认今天高亮样式
     *
     * 默认为 ""
     */
    todayClass?: any;
    /**
     * 日期数字上方文字的自定义样式类
     *
     * 默认为 ""
     */
    dayTopClass?: any;
    /**
     * 日期数字下方文字的自定义样式类
     *
     * 默认为 ""
     */
    dayBottomClass?: any;
    /**
     * 日期单元格容器的自定义样式类，仅在传入 day-extras 时生效，可用于调整单元格高度等
     *
     * 默认为 ""
     */
    dayWrapClass?: any;
    /**
     * 是否开启日期范围选择。开启后忽略 model-value，改用 range-start / range-end
     *
     * 默认为 false
     */
    range?: boolean;
    /**
     * 范围开始日期，格式 YYYY-MM-DD，支持 v-model:range-start
     *
     * 默认为 ""
     */
    rangeStart?: string;
    /**
     * 范围结束日期，格式 YYYY-MM-DD，支持 v-model:range-end
     *
     * 默认为 ""
     */
    rangeEnd?: string;
    /**
     * 范围开始日期上方显示的标签文字，未提供 range-start 插槽时生效；文案由使用者传入，组件不做国际化
     *
     * 默认为 ""
     */
    rangeStartLabel?: string;
    /**
     * 范围结束日期上方显示的标签文字，未提供 range-end 插槽时生效；文案由使用者传入，组件不做国际化
     *
     * 默认为 ""
     */
    rangeEndLabel?: string;
    /**
     * 范围中间日期（不含首尾）的样式类
     *
     * 默认为 ""
     */
    rangeClass?: any;
    /**
     * 范围首尾标签容器的样式类
     *
     * 默认为 ""
     */
    rangeLabelClass?: any;
    /**
     * 紧凑模式：0 = 普通，1 = 纯文本布局紧凑（行高 36px），2 = 三段式单元格布局紧凑（单元格 44px）。用于窄屏下同时完整展示两个日历
     *
     * 默认为 0
     */
    compact?: number;
    /**
     * 触发 change 事件
     */
    onChange?: (date: string) => void;
  }>;
type _UniCalendarView = DefineComponent<_UniCalendarViewProps>;
/** UniCalendarView 实例 */
type _UniCalendarViewInstance = InstanceType<_UniCalendarView>;

export type {
  _UniCalendarView as UniCalendarView,
  _UniCalendarViewInstance as UniCalendarViewInstance,
  _UniCalendarViewProps as UniCalendarViewProps,
};

declare global {
  namespace UniHelper {
    /** UniCalendarView 属性 */
    export type UniCalendarViewProps = _UniCalendarViewProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-calendar-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniCalendarView = _UniCalendarView;
    /** UniCalendarView 实例 */
    export type UniCalendarViewInstance = _UniCalendarViewInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-calendar-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-calendar-view": _UniCalendarView;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-calendar-view.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-calendar-view": _UniCalendarViewProps;
    }
  }
}
