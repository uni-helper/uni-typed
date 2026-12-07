// biome-ignore lint/suspicious/noShadowRestrictedNames: Expected.
import type { Map, MapInstance, MapProps } from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Map", () => {
  expectTypeOf<MapProps>().toBeObject();
  expectTypeOf<MapProps>().toEqualTypeOf<UniHelper.MapProps>();
  expectTypeOf<MapProps["longitude"]>().toEqualTypeOf<number | undefined>();

  expectTypeOf<Map>().not.toBeAny();
  expectTypeOf<Map>().toEqualTypeOf<UniHelper.Map>();

  expectTypeOf<MapInstance>().not.toBeAny();
  expectTypeOf<MapInstance>().toBeObject();
  expectTypeOf<MapInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<MapInstance>().toEqualTypeOf<UniHelper.MapInstance>();
});
