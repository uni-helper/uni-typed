import type {
  UnicloudDb,
  UnicloudDbElement,
  UnicloudDbInstance,
  UnicloudDbProps,
  UnicloudDbRemoveOptions,
  UnicloudDbRemoveResult,
  UnicloudDbSlotScope,
} from "@uni-helper/uni-cloud-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UnicloudDb", () => {
  expectTypeOf<UnicloudDbProps>().toBeObject();
  expectTypeOf<UnicloudDbProps>().toEqualTypeOf<UniHelper.UnicloudDbProps>();
  expectTypeOf<UnicloudDbProps["limitlevel"]>().toEqualTypeOf<
    number | undefined
  >();

  expectTypeOf<UnicloudDb>().not.toBeAny();
  expectTypeOf<UnicloudDb>().toEqualTypeOf<UniHelper.UnicloudDb>();

  expectTypeOf<UnicloudDbInstance>().not.toBeAny();
  expectTypeOf<UnicloudDbInstance>().toBeObject();
  expectTypeOf<UnicloudDbInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UnicloudDbInstance>().toEqualTypeOf<UniHelper.UnicloudDbInstance>();
  expectTypeOf<UnicloudDbInstance["dataList"]>().toBeArray();
  expectTypeOf<UnicloudDbSlotScope["loading"]>().toEqualTypeOf<boolean>();
  expectTypeOf<UnicloudDbInstance["loadData"]>().toBeFunction();
  expectTypeOf<UnicloudDbElement["loadMore"]>().toBeFunction();
  expectTypeOf<
    NonNullable<UnicloudDbRemoveOptions["success"]>
  >().toBeFunction();
  expectTypeOf<UnicloudDbRemoveResult["deleted"]>().toEqualTypeOf<number>();
});
