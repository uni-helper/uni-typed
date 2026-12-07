import type { DefineComponent } from "vue";
import type { CommonProps, UniEvent } from "./common";

/**
 * 分页策略
 *
 * add 下一页的数据追加到已有数据中
 *
 * replace 用当前页的数据替换已有数据
 */
type _UnicloudDbPageData = "add" | "replace";

/**
 * 加载数据的时机
 *
 * auto 页面就绪后或属性变化后加载数据
 *
 * onready 页面就绪后不自动加载，属性变化后才加载
 *
 * manual 不自动加载，由代码调用 loadData 加载
 */
type _UnicloudDbLoadtime = "auto" | "onready" | "manual";

/** 分页信息，由 v-slot:default 提供 */
interface _UnicloudDbPagination {
  /** 当前页号 */
  current: number;
  /** 分页大小 */
  size: number;
  /** 数据总量。仅 getcount="true" 时有值 */
  count?: number;
}

/**
 * 查询结果
 *
 * 字段取自 UTSJSONObject。TS 没有对应类型，这里用 any。
 */
interface _UnicloudDbGetResult {
  /** 已加载的数据 */
  data: Array<any>;
  /** 匹配到的数据总量 */
  count?: number;
  /** 请求 id */
  requestId?: string;
}

/** 新增结果 */
interface _UnicloudDbAddResult {
  /** 新增记录的 id */
  id: string;
  /** 请求 id */
  requestId?: string;
}

/** 更新结果 */
interface _UnicloudDbUpdateResult {
  /** 更新成功的记录数 */
  updated: number;
  /** 请求 id */
  requestId?: string;
}

/** 移除结果 */
interface _UnicloudDbRemoveResult {
  /** 删除成功的记录数 */
  deleted: number;
}

/** loadData 的可选参数 */
interface _UnicloudDbLoadDataOptions {
  /** 是否清空已有数据。默认 false */
  clear?: boolean;
  /** 指定当前页号 */
  current?: number;
  /** 成功回调 */
  success?: (res?: _UnicloudDbGetResult) => void;
  /** 失败回调 */
  fail?: (err?: any) => void;
  /** 完成回调 */
  complete?: () => void;
}

/** add 的可选参数 */
interface _UnicloudDbAddOptions {
  /** 是否显示 Toast。默认 true */
  showToast?: boolean;
  /** Toast 标题 */
  toastTitle?: string;
  /** 是否显示 Loading。默认 true */
  needLoading?: boolean;
  /** Loading 标题 */
  loadingTitle?: string;
  /** 成功回调 */
  success?: (res?: _UnicloudDbAddResult) => void;
  /** 失败回调 */
  fail?: (err?: any) => void;
  /** 完成回调 */
  complete?: () => void;
}

/** update 的可选参数 */
interface _UnicloudDbUpdateOptions {
  /** 是否显示更新后的 Toast。默认 true */
  showToast?: boolean;
  /** 更新成功后的 Toast 标题。默认 "" */
  toastTitle?: string;
  /** 确认框标题 */
  confirmTitle?: string;
  /** 确认框内容 */
  confirmContent?: string;
  /** 是否显示确认框。默认 true */
  needConfirm?: boolean;
  /** 是否显示 Loading。默认 true */
  needLoading?: boolean;
  /** Loading 标题 */
  loadingTitle?: string;
  /** 成功回调 */
  success?: (res?: _UnicloudDbUpdateResult) => void;
  /** 失败回调 */
  fail?: (err?: any) => void;
  /** 完成回调 */
  complete?: () => void;
}

/** remove 的可选参数 */
interface _UnicloudDbRemoveOptions {
  /** 是否显示 Toast。默认 true */
  showToast?: boolean;
  /** 是否显示确认框。默认 true */
  needConfirm?: boolean;
  /** 是否显示 Loading。默认 true */
  needLoading?: boolean;
  /** 成功回调 */
  success?: (res?: _UnicloudDbRemoveResult) => void;
  /** 失败回调 */
  fail?: (err?: any) => void;
  /** 完成回调 */
  complete?: () => void;
}

/** 成功回调。data 是本次查询结果 */
type _UnicloudDbOnLoad = (
  data: Array<any>,
  ended: boolean,
  pagination: _UnicloudDbPagination,
) => void;

/** 失败回调 */
type _UnicloudDbOnError = (event: UniEvent) => void;

/** 数据库查询组件属性 */
type _UnicloudDbProps = CommonProps &
  Partial<{
    /** 表名 */
    collection: string;
    /** 指定要查询的字段，多个字段用 , 分割 */
    field: string;
    /** 查询条件 */
    where: string;
    /** 排序字段及正序倒序设置 */
    orderby: string;
    /** 对数据进行分组 */
    groupby: string;
    /** 对数据进行分组统计 */
    groupField: string;
    /** 是否对查询结果去重。默认 false */
    distinct: boolean;
    /** 分页策略。默认 add */
    pageData: _UnicloudDbPageData;
    /** 当前页 */
    pageCurrent: number;
    /** 每页数据数量 */
    pageSize: number;
    /** 是否只返回第一条数据。默认 false */
    getone: boolean;
    /** 是否查询数据总量。默认 false */
    getcount: boolean;
    /** 是否查询树状结构数据 */
    gettree: boolean;
    /** gettree 的第一层级条件。省略时从最顶级开始 */
    startwith: string;
    /** gettree 返回的最大层级。默认 10，最大 15，最小 1 */
    limitlevel: number;
    /** 是否手动加载数据。默认 false。改用 loadtime="manual" */
    manual: boolean;
    /** 加载数据的时机。默认 auto */
    loadtime: _UnicloudDbLoadtime;
    /** 已废弃。改用 JQL 触发器 */
    action: string;
    /** 成功回调 */
    onLoad?: _UnicloudDbOnLoad;
    /** 失败回调 */
    onError?: _UnicloudDbOnError;
  }>;

/** v-slot:default 提供的作用域 */
interface _UnicloudDbSlotScope {
  /** 查询结果。getone="true" 时是单条数据 */
  data: Array<any>;
  /** 是否正在查询 */
  loading: boolean;
  /** 是否还有更多数据 */
  hasMore: boolean;
  /** 分页信息 */
  pagination: _UnicloudDbPagination;
  /** 查询错误 */
  error?: any;
}

/** 元素暴露的属性与方法。通过 ref 访问 */
interface _UnicloudDbElement {
  /** 已加载的数据 */
  dataList: Array<any>;
  /** 加载数据。manual 或 loadtime="manual" 时用它触发查询 */
  loadData: (options?: _UnicloudDbLoadDataOptions) => void;
  /** 加载下一页。成功后当前页加 1 */
  loadMore: () => void;
  /** 新增数据 */
  add: (value: any, options?: _UnicloudDbAddOptions) => void;
  /** 移除数据 */
  remove: (id?: any, options?: _UnicloudDbRemoveOptions) => void;
  /** 更新数据 */
  update: (id: string, value: any, options?: _UnicloudDbUpdateOptions) => void;
}

/** 数据库查询组件 */
type _UnicloudDb = DefineComponent<_UnicloudDbProps>;

/** 数据库查询组件实例 */
type _UnicloudDbInstance = InstanceType<_UnicloudDb> & _UnicloudDbElement;

export type {
  _UnicloudDb as UnicloudDb,
  _UnicloudDbAddOptions as UnicloudDbAddOptions,
  _UnicloudDbAddResult as UnicloudDbAddResult,
  _UnicloudDbElement as UnicloudDbElement,
  _UnicloudDbGetResult as UnicloudDbGetResult,
  _UnicloudDbInstance as UnicloudDbInstance,
  _UnicloudDbLoadDataOptions as UnicloudDbLoadDataOptions,
  _UnicloudDbLoadtime as UnicloudDbLoadtime,
  _UnicloudDbOnError as UnicloudDbOnError,
  _UnicloudDbOnLoad as UnicloudDbOnLoad,
  _UnicloudDbPageData as UnicloudDbPageData,
  _UnicloudDbPagination as UnicloudDbPagination,
  _UnicloudDbProps as UnicloudDbProps,
  _UnicloudDbRemoveOptions as UnicloudDbRemoveOptions,
  _UnicloudDbRemoveResult as UnicloudDbRemoveResult,
  _UnicloudDbSlotScope as UnicloudDbSlotScope,
  _UnicloudDbUpdateOptions as UnicloudDbUpdateOptions,
  _UnicloudDbUpdateResult as UnicloudDbUpdateResult,
};

declare global {
  namespace UniHelper {
    /** UnicloudDb 属性 */
    export type UnicloudDbProps = _UnicloudDbProps;
    /**
     * 数据库查询组件
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/unicloud-db.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UnicloudDb = _UnicloudDb;
    /** UnicloudDb 实例 */
    export type UnicloudDbInstance = _UnicloudDbInstance;
    /** UnicloudDb 的插槽作用域 */
    export type UnicloudDbSlotScope = _UnicloudDbSlotScope;
    /** UnicloudDb 元素 */
    export type UnicloudDbElement = _UnicloudDbElement;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 数据库查询组件
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/unicloud-db.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    UnicloudDb: _UnicloudDb;
  }
}
