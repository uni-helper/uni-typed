import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-calendar-picker.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniCalendarPickerProps = CommonProps &
  Partial<{
    /**
     * 是否开启日期范围选择
     *
     * 默认为 false
     */
    range?: boolean;
    /**
     * 单选值，格式 YYYY-MM-DD，支持 v-model；range 为 true 时忽略
     *
     * 默认为 ""
     */
    modelValue?: string;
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
     * 未选择日期时的占位文字，组件不提供内置文案
     *
     * 默认为 ""
     */
    placeholder?: string;
    /**
     * 弹层标题文字，组件不提供内置文案
     *
     * 默认为 ""
     */
    title?: string;
    /**
     * 语言标识，透传给日历视图
     *
     * 默认为 ""
     */
    locale?: string;
    /**
     * 一周起始日，透传给日历视图；-1 表示按语言自动适配
     *
     * 默认为 -1
     */
    weekStart?: number;
    /**
     * 可选的最小日期，格式 YYYY-MM-DD，透传给日历视图
     *
     * 默认为 ""
     */
    minDate?: string;
    /**
     * 可选的最大日期，格式 YYYY-MM-DD，透传给日历视图
     *
     * 默认为 ""
     */
    maxDate?: string;
    /**
     * 节假日日期列表，格式 YYYY-MM-DD，透传给日历视图
     *
     * 默认为 []
     */
    holidays?: string[];
    /**
     * 日期附加文字列表，透传给日历视图
     *
     * 默认为 []
     */
    dayExtras?: any[];
    /**
     * 范围开始日期上方的标签文字，透传给日历视图
     *
     * 默认为 ""
     */
    rangeStartLabel?: string;
    /**
     * 范围结束日期上方的标签文字，透传给日历视图
     *
     * 默认为 ""
     */
    rangeEndLabel?: string;
    /**
     * 是否开启确认模式：弹层底部显示已选日期预览（范围模式分别显示开始与结束日期），左上角变为取消、右上角为确定；点击确定才提交选择并关闭弹层，点取消、遮罩、返回键等关闭方式不会提交选择
     *
     * 默认为 false
     */
    confirm?: boolean;
    /**
     * 是否禁用触发区
     *
     * 默认为 false
     */
    disabled?: boolean;
    /**
     * 弹层容器的样式类，作用于弹层根节点
     *
     * 默认为 ""
     */
    popClass?: any;
    /**
     * 遮罩层的样式类
     *
     * 默认为 ""
     */
    maskClass?: any;
    /**
     * 默认触发区的样式类，仅在使用默认触发区时生效
     *
     * 默认为 ""
     */
    inputClass?: any;
    /**
     * 弹层关闭按钮的样式类
     *
     * 默认为 ""
     */
    cancelClass?: any;
    /**
     * 确认模式底部预览结果区域的样式类，仅 confirm 为 true 时生效
     *
     * 默认为 ""
     */
    previewResultClass?: any;
    /**
     * 确认模式底部预览结果文字的样式类，仅 confirm 为 true 时生效
     *
     * 默认为 ""
     */
    previewResultTextClass?: any;
    /**
     * 日历年月标题的样式类，透传给日历视图
     *
     * 默认为 ""
     */
    yearMonthClass?: any;
    /**
     * 日历年月切换箭头的样式类，透传给日历视图
     *
     * 默认为 ""
     */
    yearMonthArrowClass?: any;
    /**
     * 日历星期标题行的样式类，透传给日历视图
     *
     * 默认为 ""
     */
    weekClass?: any;
    /**
     * 日历星期标题项的样式类，透传给日历视图
     *
     * 默认为 ""
     */
    weekItemClass?: any;
    /**
     * 日历日期单元格的样式类，透传给日历视图
     *
     * 默认为 ""
     */
    dayClass?: any;
    /**
     * 日历选中日期的样式类，透传给日历视图
     *
     * 默认为 ""
     */
    daySelectedClass?: any;
    /**
     * 范围内中间日期的样式类，透传给日历视图
     *
     * 默认为 ""
     */
    rangeClass?: any;
    /**
     * 范围首尾标签容器的样式类，透传给日历视图
     *
     * 默认为 ""
     */
    rangeLabelClass?: any;
    /**
     * 触发 change 事件
     */
    onChange?: (value: string | any) => void;
    /**
     * 触发 popupopened 事件
     */
    onPopupopened?: () => void;
    /**
     * 触发 popupclosed 事件
     */
    onPopupclosed?: () => void;
  }>;
type _UniCalendarPicker = DefineComponent<_UniCalendarPickerProps>;
/** UniCalendarPicker 实例 */
type _UniCalendarPickerInstance = InstanceType<_UniCalendarPicker>;

export type {
  _UniCalendarPicker as UniCalendarPicker,
  _UniCalendarPickerInstance as UniCalendarPickerInstance,
  _UniCalendarPickerProps as UniCalendarPickerProps,
};

declare global {
  namespace UniHelper {
    /** UniCalendarPicker 属性 */
    export type UniCalendarPickerProps = _UniCalendarPickerProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-calendar-picker.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniCalendarPicker = _UniCalendarPicker;
    /** UniCalendarPicker 实例 */
    export type UniCalendarPickerInstance = _UniCalendarPickerInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-calendar-picker.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-calendar-picker": _UniCalendarPicker;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-calendar-picker.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-calendar-picker": _UniCalendarPickerProps;
    }
  }
}
