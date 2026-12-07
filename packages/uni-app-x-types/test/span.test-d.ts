import type {
  Span,
  SpanInstance,
  SpanProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Span", () => {
  expectTypeOf<SpanProps>().toBeObject();
  expectTypeOf<SpanProps>().toEqualTypeOf<UniHelper.SpanProps>();

  expectTypeOf<Span>().not.toBeAny();
  expectTypeOf<Span>().toEqualTypeOf<UniHelper.Span>();

  expectTypeOf<SpanInstance>().not.toBeAny();
  expectTypeOf<SpanInstance>().toBeObject();
  expectTypeOf<SpanInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<SpanInstance>().toEqualTypeOf<UniHelper.SpanInstance>();
});
