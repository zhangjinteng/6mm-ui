//#region src/components/copy-workspace/finance-view.ts
function e(e, t = 0) {
	let n = Array.from(e).reduce((e, t) => e + (t.charCodeAt(0) > 255 ? 12 : 7), 0);
	return Math.max(96, n + 34 + t);
}
function t(t, n) {
	return t.map(([t, r, i, a]) => ({
		key: t,
		title: n ? i : r,
		width: a ?? e(n ? i : r)
	}));
}
function n(e, t, n) {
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
function r(e, t, n, r = (e) => e) {
	let i = (e) => {
		let t = String(e ?? "");
		return (/^[=+@\t\r]/.test(t) || /^-/.test(t) && !/^-\d+(\.\d+)?$/.test(t)) && (t = "'" + t), "\"" + t.replaceAll("\"", "\"\"") + "\"";
	}, a = [t.map((e) => i(e.title)), ...n.map((e) => t.map((t) => i(r(e[t.key]))))], o = new Blob(["﻿", a.map((e) => e.join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" }), s = URL.createObjectURL(o), c = document.createElement("a");
	c.href = s, c.download = e + ".csv", c.click(), setTimeout(() => URL.revokeObjectURL(s), 1e3);
}
//#endregion
export { t as i, e as n, r, n as t };

//# sourceMappingURL=finance-view-DzlB4FNp.js.map