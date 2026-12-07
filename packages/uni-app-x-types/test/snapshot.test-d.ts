import type {
  Snapshot,
  SnapshotInstance,
  SnapshotProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Snapshot", () => {
  expectTypeOf<SnapshotProps>().toBeObject();
  expectTypeOf<SnapshotProps>().toEqualTypeOf<UniHelper.SnapshotProps>();

  expectTypeOf<Snapshot>().not.toBeAny();
  expectTypeOf<Snapshot>().toEqualTypeOf<UniHelper.Snapshot>();

  expectTypeOf<SnapshotInstance>().not.toBeAny();
  expectTypeOf<SnapshotInstance>().toBeObject();
  expectTypeOf<SnapshotInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<SnapshotInstance>().toEqualTypeOf<UniHelper.SnapshotInstance>();
});
