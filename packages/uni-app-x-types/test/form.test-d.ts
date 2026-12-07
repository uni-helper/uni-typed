import type {
  Form,
  FormInstance,
  FormProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Form", () => {
  expectTypeOf<FormProps>().toBeObject();
  expectTypeOf<FormProps>().toEqualTypeOf<UniHelper.FormProps>();
  expectTypeOf<FormProps["disabled"]>().toEqualTypeOf<boolean | undefined>();

  expectTypeOf<Form>().not.toBeAny();
  expectTypeOf<Form>().toEqualTypeOf<UniHelper.Form>();

  expectTypeOf<FormInstance>().not.toBeAny();
  expectTypeOf<FormInstance>().toBeObject();
  expectTypeOf<FormInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<FormInstance>().toEqualTypeOf<UniHelper.FormInstance>();
});
