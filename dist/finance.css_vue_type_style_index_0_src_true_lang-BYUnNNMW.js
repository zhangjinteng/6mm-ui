//#region src/components/copy-workspace/finance-view.ts
function e(e, t) {
	return e.map(([e, n, r, i]) => ({
		key: e,
		title: t ? r : n,
		width: i ?? 132
	}));
}
function t(e, t, n) {
	return {
		key: e,
		label: t,
		type: "select",
		clearable: !0,
		options: n.map(([e, t]) => ({
			value: e,
			label: t
		}))
	};
}
function n(e, t, n) {
	let r = (e) => {
		let t = String(e ?? "");
		return (/^[=+@\t\r]/.test(t) || /^-/.test(t) && !/^-\d+(\.\d+)?$/.test(t)) && (t = "'" + t), "\"" + t.replaceAll("\"", "\"\"") + "\"";
	}, i = [t.map((e) => r(e.title)), ...n.map((e) => t.map((t) => r(e[t.key])))], a = new Blob(["﻿", i.map((e) => e.join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" }), o = URL.createObjectURL(a), s = document.createElement("a");
	s.href = o, s.download = e + ".csv", s.click(), setTimeout(() => URL.revokeObjectURL(o), 1e3);
}
//#endregion
export { n, e as r, t };

//# sourceMappingURL=finance.css_vue_type_style_index_0_src_true_lang-BYUnNNMW.js.map