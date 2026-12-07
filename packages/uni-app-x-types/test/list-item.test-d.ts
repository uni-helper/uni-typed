import type {
  ListItem,
  ListItemInstance,
  ListItemProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("ListItem", () => {
  expectTypeOf<ListItemProps>().toBeObject();
  expectTypeOf<ListItemProps>().toEqualTypeOf<UniHelper.ListItemProps>();
  expectTypeOf<ListItemProps["type"]>().toEqualTypeOf<number | undefined>();

  expectTypeOf<ListItem>().not.toBeAny();
  expectTypeOf<ListItem>().toEqualTypeOf<UniHelper.ListItem>();

  expectTypeOf<ListItemInstance>().not.toBeAny();
  expectTypeOf<ListItemInstance>().toBeObject();
  expectTypeOf<ListItemInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<ListItemInstance>().toEqualTypeOf<UniHelper.ListItemInstance>();
});
