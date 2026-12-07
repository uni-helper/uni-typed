import type { DefineComponent } from "vue";
import type { CommonProps, UniEvent } from "./common";

/**
 * 富文本编辑器，可以对图片、文字进行编辑。
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/editor.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _EditorProps = CommonProps &
  Partial<{
    /**
     * 设置编辑器为只读
     *
     * 默认为 false
     */
    readOnly: boolean;
    /**
     * 提示信息
     */
    placeholder: string;
    /**
     * 点击图片时显示图片大小控件
     *
     * 默认为 false
     */
    showImgSize: boolean;
    /**
     * 点击图片时显示工具栏控件
     *
     * 默认为 false
     */
    showImgToolbar: boolean;
    /**
     * 点击图片时显示修改尺寸控件
     *
     * 默认为 false
     */
    showImgResize: boolean;
    /**
     * *(Array.&lt;string&gt;)*编辑器允许的名单内的格式
     */
    enableFormats: any;
    /**
     * 输入类型，暂只支持 "none": 聚焦时不弹出键盘
     *
     * 默认为 "null"
     */
    type: "none";
    /**
     * 表单的控件名称，作为键值对的一部分与表单(form组件)一同提交
     */
    name: string;
    /**
     * 编辑器初始化完成时触发
     */
    onReady?: (event: UniEvent) => void;
    /**
     * 编辑器聚焦时触发
     */
    onFocus?: (event: UniEvent) => void;
    /**
     * 编辑器失去焦点时触发
     */
    onBlur?: (event: UniEvent) => void;
    /**
     * 编辑器内容改变时触发
     */
    onInput?: (event: UniEvent) => void;
    /**
     * 通过 Context 方法改变编辑器内样式时触发，返回选区已设置的样式
     */
    onStatuschange?: (event: UniEvent) => void;
  }>;

type _Editor = DefineComponent<_EditorProps>;

/** 富文本编辑器，可以对图片、文字进行编辑。实例 */
type _EditorInstance = InstanceType<_Editor>;

export type {
  _Editor as Editor,
  _EditorInstance as EditorInstance,
  _EditorProps as EditorProps,
};

declare global {
  namespace UniHelper {
    /** 富文本编辑器，可以对图片、文字进行编辑。属性 */
    export type EditorProps = _EditorProps;
    /**
     * 富文本编辑器，可以对图片、文字进行编辑。
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/editor.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Editor = _Editor;
    /** 富文本编辑器，可以对图片、文字进行编辑。实例 */
    export type EditorInstance = _EditorInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 富文本编辑器，可以对图片、文字进行编辑。
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/editor.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    editor: _Editor;
  }
}
