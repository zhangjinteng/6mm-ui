import { t as e } from "./_plugin-vue_export-helper-sov_keps.js";
import { createElementBlock as t, createElementVNode as n, createTextVNode as r, defineComponent as i, openBlock as a, toDisplayString as o } from "vue";
//#region src/components/copy-workspace/SettingSwitch.vue?vue&type=script&setup=true&lang.ts
var s = [
	"aria-label",
	"aria-checked",
	"disabled"
], c = /*#__PURE__*/ e(/* @__PURE__ */ i({
	__name: "SettingSwitch",
	props: {
		value: {},
		label: {},
		disabled: { type: Boolean },
		t: { type: Function }
	},
	emits: ["change"],
	setup(e) {
		return (i, c) => (a(), t("button", {
			type: "button",
			class: "copy-switch",
			role: "switch",
			"aria-label": e.label,
			"aria-checked": e.value === "开启",
			disabled: e.disabled,
			onClick: c[0] ||= (t) => i.$emit("change", e.value === "开启" ? "关闭" : "开启")
		}, [c[1] ||= n("i", { "aria-hidden": "true" }, null, -1), r(o(e.t(e.value)), 1)], 8, s));
	}
}), [["__scopeId", "data-v-642956f0"]]);
//#endregion
export { c as t };

//# sourceMappingURL=settings-layout.css_vue_type_style_index_0_src_true_lang-fGW8j9VL.js.map