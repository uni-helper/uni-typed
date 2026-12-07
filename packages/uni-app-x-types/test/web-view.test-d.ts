import type {
  WebView,
  WebViewInstance,
  WebViewProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("WebView", () => {
  expectTypeOf<WebViewProps>().toBeObject();
  expectTypeOf<WebViewProps>().toEqualTypeOf<UniHelper.WebViewProps>();
  expectTypeOf<WebViewProps["allow"]>().toEqualTypeOf<string | undefined>();

  expectTypeOf<WebView>().not.toBeAny();
  expectTypeOf<WebView>().toEqualTypeOf<UniHelper.WebView>();

  expectTypeOf<WebViewInstance>().not.toBeAny();
  expectTypeOf<WebViewInstance>().toBeObject();
  expectTypeOf<WebViewInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<WebViewInstance>().toEqualTypeOf<UniHelper.WebViewInstance>();
});
