import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";
import type {
  UniPickerCancelEvent,
  UniPickerChangeEvent,
  UniPickerColumnChangeEvent,
} from "./events";

/**
 * 从底部弹起的滚动选择器，现支持五种选择器，通过mode来区分，分别是普通选择器，多列选择器，时间选择器，日期选择器，省市区选择器，默认是普通选择器。
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/picker.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _PickerProps = CommonProps &
  Partial<{
    /**
     * 是否禁用
     *
     * 默认为 false
     */
    disabled: boolean;
    /**
     * 选择器类型
     *
     * 默认为 "selector"
     */
    mode: "selector" | "multiSelector" | "time" | "date" | "region";
    /**
     * mode为 selector 或 multiSelector 时，range 有效
     *
     * 默认为 \[\]
     */
    range: string[];
    /**
     * 当 range 是一个 Object Array 时，通过 range-key 来指定 Object 中 key 的值作为选择器显示内容
     */
    rangeKey: string;
    /**
     * 表示选择了 range 中的第几个（下标从 0 开始）
     */
    value: (string | number | number)[];
    /**
     * 表示有效时间范围的开始
     */
    start: string;
    /**
     * 表示有效时间范围的结束
     */
    end: string;
    /**
     * 有效值 year,month,day，表示选择器的粒度
     *
     * 默认为 "day"
     */
    fields: "year" | "month" | "day";
    /**
     * 可为每一列的顶部添加一个自定义的项
     */
    customItem: string;
    /**
     * 选择器的标题，仅微信小程序安卓端可用
     */
    headerText: string;
    /**
     * mode="region" 时有效，选择器层级
     */
    level: "province" | "city" | "region" | "sub-district";
    /**
     * 表单的控件名称，作为键值对的一部分与表单(form组件)一同提交
     */
    name: string;
    /**
     * value 改变时触发 change 事件，event.detail = {value: value}
     */
    onChange?: (event: UniPickerChangeEvent) => void;
    /**
     * 某一列的值改变时触发 columnchange 事件，event.detail = {column: column, value: value}，column 的值表示改变了第几列（下标从0开始），value 的值表示变更值的下标
     */
    onColumnchange?: (event: UniPickerColumnChangeEvent) => void;
    /**
     * 取消选择时触发
     */
    onCancel?: (event: UniPickerCancelEvent) => void;
  }>;

type _Picker = DefineComponent<_PickerProps>;

/** 从底部弹起的滚动选择器，现支持五种选择器，通过mode来区分，分别是普通选择器，多列选择器，时间选择器，日期选择器，省市区选择器，默认是普通选择器。实例 */
type _PickerInstance = InstanceType<_Picker>;

export type {
  _Picker as Picker,
  _PickerInstance as PickerInstance,
  _PickerProps as PickerProps,
};

declare global {
  namespace UniHelper {
    /** 从底部弹起的滚动选择器，现支持五种选择器，通过mode来区分，分别是普通选择器，多列选择器，时间选择器，日期选择器，省市区选择器，默认是普通选择器。属性 */
    export type PickerProps = _PickerProps;
    /**
     * 从底部弹起的滚动选择器，现支持五种选择器，通过mode来区分，分别是普通选择器，多列选择器，时间选择器，日期选择器，省市区选择器，默认是普通选择器。
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/picker.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Picker = _Picker;
    /** 从底部弹起的滚动选择器，现支持五种选择器，通过mode来区分，分别是普通选择器，多列选择器，时间选择器，日期选择器，省市区选择器，默认是普通选择器。实例 */
    export type PickerInstance = _PickerInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 从底部弹起的滚动选择器，现支持五种选择器，通过mode来区分，分别是普通选择器，多列选择器，时间选择器，日期选择器，省市区选择器，默认是普通选择器。
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/picker.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    picker: _Picker;
  }
}
