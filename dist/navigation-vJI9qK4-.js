//#region src/components/copy-workspace/navigation.ts
var e = [
	{
		id: "copy-applications",
		name: "申请审核",
		en: "Applications",
		screen: "applications",
		section: "lead"
	},
	{
		id: "copy-leaders",
		name: "带单员管理",
		en: "Lead traders",
		screen: "people",
		section: "lead"
	},
	{
		id: "copy-leader-changes",
		name: "资格变更",
		en: "Qualification history",
		screen: "people",
		section: "lead"
	},
	{
		id: "copy-lead-orders",
		name: "带单订单",
		en: "Lead orders",
		screen: "operations",
		section: "lead"
	},
	{
		id: "copy-follow-accounts",
		name: "跟单用户",
		en: "Followers",
		screen: "people",
		section: "follow"
	},
	{
		id: "copy-follow-orders",
		name: "跟单订单",
		en: "Copy orders",
		screen: "operations",
		section: "follow"
	},
	{
		id: "copy-trials",
		name: "模拟跟单",
		en: "Simulated copies",
		screen: "people",
		section: "follow"
	},
	{
		id: "copy-executions",
		name: "执行记录",
		en: "Executions",
		screen: "operations",
		section: "execution"
	},
	{
		id: "copy-settlements",
		name: "结算记录",
		en: "Settlements",
		screen: "operations",
		section: "execution"
	},
	{
		id: "copy-exit-losses",
		name: "待补亏损",
		en: "Exit losses",
		screen: "operations",
		section: "execution"
	},
	{
		id: "copy-rules",
		name: "业务设置",
		en: "Business settings",
		screen: "settings",
		section: "config",
		platformOnly: !0
	},
	{
		id: "copy-application-settings",
		name: "申请设置",
		en: "Application settings",
		screen: "settings",
		section: "config"
	},
	{
		id: "copy-grade-settings",
		name: "带单员等级",
		en: "Leader grades",
		screen: "settings",
		section: "config"
	},
	{
		id: "copy-display",
		name: "带单标签",
		en: "Leader tags",
		screen: "settings",
		section: "config",
		platformOnly: !0
	},
	{
		id: "copy-products",
		name: "币种配置",
		en: "Trading symbols",
		screen: "settings",
		section: "config"
	},
	{
		id: "copy-frontend-settings",
		name: "前端演示",
		en: "Player preview",
		screen: "settings",
		section: "config",
		platformOnly: !0
	},
	{
		id: "asset-lead-subaccounts",
		name: "带单子账户",
		en: "Lead subaccounts",
		screen: "assets",
		section: "accounts"
	},
	{
		id: "asset-follow-subaccounts",
		name: "跟单子账户",
		en: "Copy subaccounts",
		screen: "assets",
		section: "accounts"
	},
	{
		id: "asset-copy-ledger",
		name: "子账户资金流水",
		en: "Subaccount ledger",
		screen: "operations",
		section: "ledger"
	},
	{
		id: "copy-trade-report",
		name: "跟单交易",
		en: "Copy trading",
		screen: "reports",
		section: "reports"
	},
	{
		id: "copy-leader-report",
		name: "带单员统计",
		en: "Lead trader statistics",
		screen: "reports",
		section: "reports"
	},
	{
		id: "copy-user-report",
		name: "跟单用户统计",
		en: "Follower statistics",
		screen: "reports",
		section: "reports"
	},
	{
		id: "copy-share-report",
		name: "分润统计",
		en: "Profit sharing",
		screen: "reports",
		section: "reports"
	}
];
function t(t, n) {
	let r = n === "copy-share-ledger" ? "asset-copy-ledger" : n;
	return e.find((e) => e.id === r && (t === "platform" || !e.platformOnly));
}
//#endregion
export { e as n, t };

//# sourceMappingURL=navigation-vJI9qK4-.js.map