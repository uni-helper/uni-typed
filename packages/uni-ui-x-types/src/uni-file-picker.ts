import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-file-picker.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniFilePickerProps = CommonProps &
  Partial<{
    /**
     * 组件数据，支持 v-model，格式由 return-type 决定
     *
     * 默认为 []
     */
    modelValue?: any[] | Record<string, any> | null;
    /**
     * 不使用 v-model 时传入的组件数据，格式由 return-type 决定
     *
     * 默认为 []
     */
    value?: any[] | Record<string, any> | null;
    /**
     * 限制 value 格式，array 时返回数组，object 时只能单选且会覆盖
     *
     * 默认为 "array"
     */
    returnType?: string;
    /**
     * 是否自动上传，false 时仅选择不触发上传
     *
     * 默认为 true
     */
    autoUpload?: boolean;
    /**
     * 最大选择个数
     *
     * 默认为 9
     */
    limit?: number | string;
    /**
     * 选择图片后的文件列表样式，grid 宫格显示，list 列表显示
     *
     * 默认为 "grid"
     */
    mode?: string;
    /**
     * 选择文件类型，image 只选图片，video 只选视频，all 选择任意文件，mix 同时选择图片和视频（仅 App）
     *
     * 默认为 "image"
     */
    fileMediatype?: string;
    /**
     * 选择文件后缀，支持数组或逗号分隔字符串
     *
     * 默认为 []
     */
    fileExtname?: string[] | string;
    /**
     * 组件标题，右侧显示上传计数
     *
     * 默认为 ""
     */
    title?: string;
    /**
     * 上传服务商
     *
     * 默认为 ""
     */
    provider?: string;
    /**
     * 上传到云存储的目录
     *
     * 默认为 ""
     */
    dir?: string;
    /**
     * 选择来源，album 从相册选择，camera 使用相机
     *
     * 默认为 ['album']
     */
    sourceType?: string[];
    /**
     * 是否压缩所选文件，original 原图 compressed 压缩图
     *
     * 默认为 ['original','compressed']
     */
    sizeType?: string[];
    /**
     * 相册选择模式，custom 自定义选择器 system 系统相册
     *
     * 默认为 "system"
     */
    albumMode?: string;
    /**
     * 摄像头，front 前置 back 后置
     *
     * 默认为 "back"
     */
    camera?: string;
    /**
     * 拍摄视频最长时长，单位秒
     *
     * 默认为 10
     */
    maxDuration?: number;
    /**
     * chooseMedia 的媒体类型，image 图片 video 视频 mix 混合
     *
     * 默认为 ['image','video']
     */
    mediaType?: string[];
    /**
     * 是否压缩所选视频
     *
     * 默认为 false
     */
    compressed?: boolean;
    /**
     * 屏幕方向，仅 Android 生效，auto 自动 portrait 竖屏 landscape 横屏
     *
     * 默认为 ""
     */
    pageOrientation?: string;
    /**
     * 图片宫格单元格的自定义样式类
     *
     * 默认为 ""
     */
    imageClass?: any;
    /**
     * 文件列表区域的自定义样式类
     *
     * 默认为 ""
     */
    listClass?: any;
    /**
     * 标题的自定义样式类
     *
     * 默认为 ""
     */
    titleClass?: any;
    /**
     * 右侧计数的自定义样式类
     *
     * 默认为 ""
     */
    countClass?: any;
    /**
     * 列表项的自定义样式类
     *
     * 默认为 ""
     */
    itemClass?: any;
    /**
     * 添加或选择按钮区域的自定义样式类
     *
     * 默认为 ""
     */
    placeholderClass?: any;
    /**
     * 删除按钮的自定义样式类
     *
     * 默认为 ""
     */
    delIconClass?: any;
    /**
     * 上传进度条的自定义样式类
     *
     * 默认为 ""
     */
    progressClass?: any;
    /**
     * 上传失败重试遮罩的自定义样式类
     *
     * 默认为 ""
     */
    errorClass?: any;
    /**
     * 触发 select 事件
     */
    onSelect?: (result: Record<string, any>) => void;
    /**
     * 触发 progress 事件
     */
    onProgress?: (result: Record<string, any>) => void;
    /**
     * 触发 success 事件
     */
    onSuccess?: (result: Record<string, any>) => void;
    /**
     * 触发 fail 事件
     */
    onFail?: (result: Record<string, any>) => void;
    /**
     * 触发 delete 事件
     */
    onDelete?: (result: Record<string, any>) => void;
  }>;
type _UniFilePicker = DefineComponent<_UniFilePickerProps>;
/** UniFilePicker 实例 */
type _UniFilePickerInstance = InstanceType<_UniFilePicker>;

export type {
  _UniFilePicker as UniFilePicker,
  _UniFilePickerInstance as UniFilePickerInstance,
  _UniFilePickerProps as UniFilePickerProps,
};

declare global {
  namespace UniHelper {
    /** UniFilePicker 属性 */
    export type UniFilePickerProps = _UniFilePickerProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-file-picker.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniFilePicker = _UniFilePicker;
    /** UniFilePicker 实例 */
    export type UniFilePickerInstance = _UniFilePickerInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-file-picker.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-file-picker": _UniFilePicker;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-file-picker.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-file-picker": _UniFilePickerProps;
    }
  }
}
