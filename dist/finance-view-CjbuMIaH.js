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
function n(e, t, n, r = (e) => e) {
	let i = (e) => {
		let t = String(e ?? "");
		return (/^[=+@\t\r]/.test(t) || /^-/.test(t) && !/^-\d+(\.\d+)?$/.test(t)) && (t = "'" + t), "\"" + t.replaceAll("\"", "\"\"") + "\"";
	}, a = [t.map((e) => i(e.title)), ...n.map((e) => t.map((t) => i(r(e[t.key]))))], o = new Blob(["﻿", a.map((e) => e.join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" }), s = URL.createObjectURL(o), c = document.createElement("a");
	c.href = s, c.download = e + ".csv", c.click(), setTimeout(() => URL.revokeObjectURL(s), 1e3);
}
//#endregion
export { n, e as r, t };

//# sourceMappingURL=finance-view-CjbuMIaH.js.map