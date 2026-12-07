import type {
  Editor,
  EditorInstance,
  EditorProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Editor", () => {
  expectTypeOf<EditorProps>().toBeObject();
  expectTypeOf<EditorProps>().toEqualTypeOf<UniHelper.EditorProps>();
  expectTypeOf<EditorProps["readOnly"]>().toEqualTypeOf<boolean | undefined>();

  expectTypeOf<Editor>().not.toBeAny();
  expectTypeOf<Editor>().toEqualTypeOf<UniHelper.Editor>();

  expectTypeOf<EditorInstance>().not.toBeAny();
  expectTypeOf<EditorInstance>().toBeObject();
  expectTypeOf<EditorInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<EditorInstance>().toEqualTypeOf<UniHelper.EditorInstance>();
});
