//#region src/components/copy-workspace/operations-data.ts
var e = {
	"copy-lead-orders": "leadOrders",
	"copy-follow-orders": "followOrders",
	"copy-executions": "executions",
	"copy-settlements": "settlements",
	"copy-exit-losses": "losses",
	"copy-share-ledger": "ledger"
};
function t(e, t) {
	let n = (e, t) => String(e ?? "").toLowerCase().includes(t);
	return e.filter((e) => Object.entries(t).every(([t, r]) => {
		if (r == null || r === "") return !0;
		let i = String(r).trim().toLowerCase();
		return t === "keyword" ? [
			"id",
			"uid",
			"leaderUid",
			"nickname",
			"leaderId",
			"relation",
			"account",
			"sourceOrder",
			"followOrder",
			"execution",
			"settlement",
			"transfer",
			"symbol",
			"basis"
		].some((t) => n(e[t], i)) : t === "leader" ? [
			"nickname",
			"leaderId",
			"leaderUid"
		].some((t) => n(e[t], i)) : t === "date" && Array.isArray(r) ? (!r[0] || e.time.slice(0, 10) >= r[0]) && (!r[1] || e.time.slice(0, 10) <= r[1]) : t === "account" ? n(e.account, i) : e[t] === r;
	}));
}
//#endregion
export { t as n, e as t };

//# sourceMappingURL=operations-data-Dy1XS3Ot.js.map