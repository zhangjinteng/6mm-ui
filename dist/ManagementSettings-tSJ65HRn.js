import { _ as e, t } from "./_plugin-vue_export-helper-sov_keps.js";
import { t as n } from "./settings-layout.css_vue_type_style_index_0_src_true_lang-fGW8j9VL.js";
import { n as r, t as ee } from "./management-3rF_NjUk.js";
import { Fragment as i, computed as a, createBlock as o, createCommentVNode as s, createElementBlock as c, createElementVNode as l, createSlots as u, createTextVNode as d, createVNode as f, defineComponent as p, mergeProps as m, normalizeClass as te, onMounted as ne, onUnmounted as re, openBlock as h, ref as g, renderList as _, resolveDynamicComponent as ie, toDisplayString as v, unref as y, withCtx as b, withModifiers as x } from "vue";
import { Crown as ae, FlaskConical as oe, Gem as se, Medal as ce, Power as le, RotateCcw as ue, Save as de, Settings2 as fe, ShieldCheck as pe, Star as me, UserCheck as he, UserRoundPlus as ge } from "@lucide/vue";
import { MmAlert as S, MmButton as C, MmCheckbox as _e, MmCollapse as ve, MmCollapseItem as ye, MmDialog as be, MmEmpty as xe, MmForm as Se, MmInput as w, MmLoading as Ce, MmSegmented as we, MmTabPane as Te, MmTable as Ee, MmTabs as De, MmTooltip as T } from "@work-gpt/6mm-ui";
//#region src/components/copy-workspace/ManagementSettings.vue?vue&type=script&setup=true&lang.ts
var Oe = ["aria-busy"], ke = { class: "copy-config-head" }, Ae = { class: "icon-title" }, je = {
	key: 0,
	class: "icon"
}, Me = { class: "copy-config-actions" }, Ne = { role: "status" }, Pe = { class: "copy-config-body" }, Fe = {
	key: 2,
	class: "copy-config-section"
}, Ie = { class: "compact" }, Le = { key: 0 }, Re = ["aria-label"], ze = { class: "copy-config-section" }, Be = ["aria-label"], Ve = { class: "copy-config-grid switches" }, He = {
	key: 0,
	class: "icon"
}, Ue = ["aria-label"], We = { key: 2 }, Ge = { key: 0 }, Ke = { class: "copy-config-section" }, qe = { class: "copy-config-grid" }, Je = ["aria-label"], Ye = { class: "copy-config-section" }, Xe = { class: "copy-config-grid switches" }, Ze = { class: "copy-config-field switch-line" }, Qe = { class: "icon" }, $e = { class: "copy-config-grid simulation" }, et = ["aria-label"], tt = { class: "copy-config-section" }, nt = ["data-product"], rt = ["aria-label"], it = { class: "copy-config-grid" }, at = { class: "copy-config-section" }, ot = { class: "compact" }, st = { class: "scope" }, ct = { class: "copy-config-section" }, lt = ["aria-label"], ut = { class: "copy-config-section" }, dt = ["aria-label"], ft = { class: "badge" }, pt = { class: "copy-config-grid" }, mt = { key: 1 }, ht = /*#__PURE__*/ t(/* @__PURE__ */ p({
	__name: "ManagementSettings",
	props: {
		host: {},
		page: {},
		load: { type: Function },
		save: { type: Function }
	},
	setup(t) {
		let p = t, { locale: ht } = e(), E = a(() => ht.value === "en-US"), D = (e, t) => E.value ? t : e, { busy: O, failed: k, submit: gt } = ee(), A = g(!1), _t = g(!1), j = g(""), M = g(), N = g({}), P = 0, vt = !0;
		re(() => {
			vt = !1, P++;
		}), ne(() => I());
		let yt = ["CONTRACT", "PREDICTION"], F = a(() => M.value?.targets.find((e) => e.id === M.value?.target)?.business), bt = a(() => yt.map((e) => ({
			value: e,
			disabled: !M.value?.targets.some((t) => t.business === e),
			label: r(e, E.value) + (W.value ? D("配置", " settings") : "")
		})));
		function xt(e) {
			let t = e.targets;
			if (!Array.isArray(t) || !Array.isArray(e.sections)) return !1;
			if (!t.length) return e.target === null && !e.sections.length && p.host !== "platform";
			let n = p.host === "platform" ? "平台" : p.host === "white-label" ? "白标" : "商户", r = t.find((t) => t.id === e.target);
			return !!r?.ownerId && !!e.version && new Set(t.map((e) => e.id)).size === t.length && new Set(t.map((e) => e.business)).size === t.length && t.every((e) => e.id && e.ownerType === n && e.ownerId === r.ownerId && yt.includes(e.business));
		}
		async function I(e) {
			let t = ++P;
			A.value = !0, _t.value = !1, k.value = !1, B.value = "", N.value = {};
			try {
				let n = await p.load(p.page, e);
				if (t !== P) return;
				if (!xt(n) || e && n.target !== e) throw Error("Invalid settings");
				for (let e of n.sections) e.id === "business" && (e.values = { ...e.values }, delete e.values.MerchantCanConfigure), N.value[e.id] = { ...e.values };
				M.value = n;
			} catch {
				t === P && (_t.value = !0, M.value = void 0);
			} finally {
				t === P && (A.value = !1);
			}
		}
		function St(e) {
			return Object.fromEntries(Object.entries(N.value[e.id] ?? {}).filter(([t, n]) => String(e.values[t] ?? "") !== String(n ?? "") || ["MinClosedOrders", "MinRegistrationDays"].includes(t) && e.values[t] == null != (n == null)));
		}
		let L = a(() => M.value?.sections.find((e) => Object.keys(St(e)).length)?.id);
		function R(e) {
			return O.value || A.value || M.value?.canWrite !== !0 || e.writable !== !0 || !!e.pending || !p.save || !!L.value && L.value !== e.id;
		}
		async function Ct(e, t) {
			if (R(e) || !t.target.reportValidity()) return;
			let n = M.value;
			if (!p.save || !n?.target) return;
			if (e.id === "application" && Number(N.value.application.WindowDays) === 0 && [
				"MinTradingDays",
				"MinClosedOrders",
				"MaxDrawdown"
			].some((e) => kt("application", e))) {
				B.value = D("设置交易条件时，统计天数须大于 0。", "Enter a positive period for trade conditions."), V.value = ["more"];
				return;
			}
			B.value = "";
			let r = St(e);
			Object.keys(r).length && (j.value = "", await gt(p.save, p.page, {
				target: n.target,
				version: n.version,
				section: e.id,
				changes: r
			}) && vt && (j.value = e.nextDay ? D("已保存，北京时间次日零点生效", "Saved for midnight Beijing time") : D("已保存", "Saved"), await I(n.target)));
		}
		let z = g();
		function wt() {
			let e = z.value;
			z.value = void 0, e?.action();
		}
		function Tt(e) {
			let t = M.value?.targets.find((t) => t.business === e);
			if (!t || O.value || A.value || t.id === M.value?.target) return;
			let n = () => {
				j.value = "", V.value = [], I(t.id);
			};
			L.value ? z.value = {
				prompt: D("放弃本次未保存的修改？", "Discard unsaved changes?"),
				action: n
			} : n();
		}
		function Et(e) {
			N.value[e.id] = { ...e.values }, j.value = "", k.value = !1;
		}
		let B = g(""), V = g([]), H = a(() => p.host === "platform"), U = a(() => p.page === "copy-rules"), W = a(() => p.page === "copy-grade-settings"), G = a(() => F.value === "PREDICTION");
		a(() => r(F.value || "", E.value));
		let K = a(() => Object.fromEntries((M.value?.sections || []).map((e) => [e.id, e]))), q = a(() => L.value ? K.value[L.value] : void 0), Dt = a(() => U.value ? r("business", E.value) : W.value ? D("带单员等级", "Leader levels") : D("申请设置", "Application settings")), Ot = a(() => U.value ? D("管理总开关、真实跟单名额及模拟项目；修改后统一保存。", "Manage trading access, follower limits and simulations for this template.") : W.value ? (K.value.limits ? D("降级与资格规则按当前业务生效，", "Downgrade and eligibility rules, ") : "") + D("合约、预测分别配置名额和等级条件。", "configure seats and grades separately for each product.") : D("合约和预测分别设置申请与审核、申请条件和重新申请间隔。", "Configure review, eligibility and reapplication by product."));
		function J(e, t) {
			return Object.prototype.hasOwnProperty.call(N.value[e] || {}, t);
		}
		function kt(e, t) {
			let n = N.value[e]?.[t];
			return n != null && n !== "";
		}
		function Y(e, t) {
			return J(e, t) && !R(K.value[e]);
		}
		function X(e, t, n) {
			Y(e, t) && (B.value = j.value = "", N.value[e][t] = n);
		}
		function Z(e, t, n = r(t, E.value)) {
			return {
				name: t,
				"aria-label": n,
				inputmode: "decimal",
				maxlength: 37,
				disabled: !Y(e, t),
				modelValue: String(N.value[e]?.[t] ?? ""),
				placeholder: J(e, t) ? D("未配置", "Not set") : "—",
				required: ![
					"InactiveDays",
					"InsufficientDays",
					"MinTradingDays",
					"MaxDrawdown"
				].includes(t),
				"onUpdate:modelValue": (n) => X(e, t, n)
			};
		}
		function At(e, t, n) {
			if (!Y(e, t)) return;
			let r = () => X(e, t, n === "开启");
			e === "business" && t === "Enabled" ? z.value = {
				prompt: D("确认" + n + "平台默认模板的跟单总开关？保存后用于后续初始化，不改动已有配置。", "Change the template switch for future initialization?"),
				action: r
			} : r();
		}
		function jt() {
			q.value && Et(q.value), B.value = "";
		}
		function Mt(e) {
			q.value && Ct(q.value, e);
		}
		let Nt = a(() => U.value ? [[
			"Enabled",
			D("跟单总开关", "Copy trading"),
			D("控制真实与模拟跟单，修改后保存生效。", "Controls real and simulated copying after saving."),
			le
		]] : [[
			"Enabled",
			D("接受申请", "Accept applications"),
			D("控制当前业务的新申请。", "Control applications for this product."),
			ge
		], [
			"ManualReview",
			D("人工审核", "Manual review"),
			D("开启转人工，关闭则达标自动通过。", "Review manually or automatically approve eligible applicants."),
			he
		]]), Pt = a(() => [[
			"MinRegistrationDays",
			D("注册天数", "Days since registration"),
			D("天", "days")
		], [
			"MinClosedOrders",
			D("累计已结束交易笔数", "Closed trades"),
			D("笔", "trades")
		]]), Q = a(() => U.value ? "business" : "application"), Ft = a(() => Object.keys(K.value).filter((e) => e.startsWith("policy.")).map((e) => ({
			id: e,
			key: e.slice(7)
		}))), It = {
			BRONZE: pe,
			SILVER: ce,
			GOLD: ae,
			PLATINUM: se,
			BLACK_GOLD: me,
			LEGEND: ae,
			DIAMOND: se,
			MASTER: me
		}, Lt = a(() => Array.from({ length: 6 }, (e, t) => ({ i: t + 1 })));
		function Rt(e) {
			let t = N.value.capacity?.["Start." + e], n = N.value.capacity?.["Start." + (e + 1)];
			return t == null || t === "" ? "—" : e === 6 ? D("总权益", "Equity") + " ≥ " + t : n == null || n === "" ? "—" : t + " ≤ " + D("总权益", "Equity") + " < " + n;
		}
		let zt = a(() => [
			{
				key: "range",
				title: D("账户总权益区间(U)", "Account equity (U)")
			},
			{
				key: "Start",
				title: D("档位起点(U)", "Tier start (U)")
			},
			{
				key: "Base",
				title: D("基础跟单名额", "Base seats")
			}
		]), Bt = a(() => [
			{
				key: "name",
				title: D("等级", "Grade"),
				width: 108
			},
			{
				key: "SettledStake",
				title: G.value ? D("7天已结算下注额至少(U)", "7-day settled stake (U)") : D("7天成交额至少(U)", "7-day volume (U)")
			},
			{
				key: "Equity",
				title: D("跟单用户总权益至少(U)", "Follower equity (U)")
			},
			{
				key: "Followers",
				title: D("或跟单人数至少", "Or followers")
			},
			{
				key: "Bonus",
				title: D("等级额外名额", "Bonus seats")
			},
			{
				key: "cap",
				title: D("最高分润比例(%)", "Share cap (%)")
			}
		]);
		function Vt(e, t, n, r) {
			return n === "cap" && !J("limits", "cap." + t) ? {
				disabled: !0,
				modelValue: String(K.value[e]?.bounds.cap ?? ""),
				placeholder: "—",
				"aria-label": r
			} : Z(n === "Bonus" ? "capacity" : "limits", n + "." + t, r);
		}
		let Ht = a(() => (M.value?.sections || []).map((e) => ({
			...e,
			keys: Object.keys(e.values).filter((t) => e.id === "business" ? ![
				"Enabled",
				"MaxLeaders",
				"InsufficientDays"
			].includes(t) : e.id === "application" ? ![
				"Enabled",
				"ManualReview",
				"ReapplyDays",
				"MinRegistrationDays",
				"MinClosedOrders"
			].includes(t) : e.id === "limits" ? t.startsWith("seats.") : e.id !== "capacity")
		})).filter((e) => e.keys.length)), Ut = a(() => [
			[D("执行与名额规则", "Execution and seats"), D("只跟随后续新订单，不复制已有持仓。资金不足或条件不符时跳过本笔，交易超时先核查。暂停后已有交易继续处理。恢复时重新检查余额、权限和名额。合约和预测按业务分别占用带单员的名额，三个预测玩法共用预测名额。用户退出完成后释放原占名额。", "Only new orders are copied. Recheck funds, permission and capacity on resumption. Existing trades continue through exit.")],
			[D("分润、补亏与资金说明", "Profit sharing, losses and funds"), D("每次订阅单独算账。先补回本次订阅的历史亏损，再对新增盈利分润。已分润的盈利不重复收费。暂停或恢复不清除旧亏损，订单未结算时等待结果入账。退出先处理旧交易、费用和应付分润，再退回可退余额。", "Each subscription makes up its prior losses before sharing new profits. Pausing preserves the loss balance.")],
			[D("模拟订单规则", "Simulation orders"), D("每轮模拟独立分配虚拟资金，余额不足时不自动重置。重新模拟时保留旧轮次的订单和盈亏，下一轮只跟随后续新订单。模拟资金不能提现，转真实跟单需另行投入真实资金。", "Simulations use separate virtual funds. Past results are retained. Virtual funds cannot be withdrawn.")],
			[D("降级、资格取消与重新申请", "Downgrades and reapplication"), D("合约、预测资格分别管理，三个预测玩法共用预测资格。降级不结束已有跟单，超过新名额上限时停止接收新用户。取消资格后停止新增，已有交易继续处理。等待期从驳回或取消生效时起算，期满需重新申请。", "Downgrades do not terminate existing subscriptions. Reapply after the waiting period following rejection or cancellation.")]
		]), $ = {
			业务总控: "此处设置平台默认模板，开户初始化时复制到新配置。开启、关闭均需二次确认，保存当前配置后生效。更改模板不会修改已有白标或商户的开关。",
			跟单总开关: "关闭后停止该配置范围的新增风险，旧交易、退出和结算继续处理。修改后保存生效。",
			每位用户最多同时执行的带单员数: "同一商户或白标内，按占用执行名额的带单员去重；同一带单员的合约、预测合计一位。待恢复、已取消的订阅不占名额；保留订阅或历史记录不等于占用名额。不限制仓位或订单数量，调低上限只限制新增，不移除已有跟随。",
			"连续资金不足(天)": "可用资金低于本次订阅的最低跟单金额时开始计时，达到配置天数且无未完成交易或划转时可释放名额。资金补足即清除计时，不必等待新订单；原订阅和历史记录保留。 此项仅保存天数，自动释放尚未启用。",
			允许新建模拟项目: "关闭只禁止新建，已有模拟项目继续运行；跟单总开关关闭时，已有模拟项目也停止新增风险。修改后保存生效。",
			"每个项目的初始模拟资金(U)": "每新建一个模拟项目，独立分配这笔虚拟资金。同一带单员的合约、涨跌预测、自选预测、预测网格各计一个项目，资金、订单和盈亏分别计算，不共用余额、不互相补亏。不可提现，不进入真实资产或分润；修改只影响新建项目，已有项目不重置。",
			每位用户同时模拟项目数: "同一商户或白标内，按用户统计未结束的模拟项目，合约及三个预测玩法合计。跟随同一带单员的两种业务占两个名额；暂停或退出处理中仍占用，全部结束后释放。数量调低不结束已有项目，只限制新增。与真实跟单名额分开统计。",
			申请与审核: "首次入驻填写基本资料，开通另一业务时复用资料。两种申请都需同意本次业务协议，并检查账户、业务授权和重复申请。修改规则不自动重审旧申请。",
			接受申请: "控制当前业务的新申请。修改规则不自动重审旧申请。",
			人工审核: "开启转人工，关闭则达标自动通过",
			合约申请条件: "注册天数从注册日起计算；交易笔数统计本业务统计天数内的真实交易，合约按已结束仓位、预测按已开奖订单计数。挂单、撤单和模拟交易不计入。",
			预测申请条件: "注册天数从注册日起计算；交易笔数统计本业务统计天数内的真实交易，合约按已结束仓位、预测按已开奖订单计数。挂单、撤单和模拟交易不计入。",
			"被拒后再次申请间隔(天)": "从拒绝时间起计算，0表示可以立即重申。可设置范围受平台限制。",
			带单员等级: "评级：每天服务器时间00:00检查一次，统计前7个完整自然日；合约和预测分别计算。\n升级：达到上一级条件，每天最多升一级。\n降级：连续不满足当前等级达到本业务配置天数，降到当天实际符合的最高等级，最低青铜；中途达标清零，降级后重新计数。同一天重复检查不累加天数。\n数据缺失不升降级，不计为不达标；恢复后重新核对连续天数。\n已有订单继续处理，不冻结资金、不清空历史亏损。\n降级不取消资格、不移除已有跟随用户、不清空历史亏损、不回写历史分润；人数超过新上限时停止接收新用户。",
			连续不达标天数: "连续达到此天数才降级；中途达标清零。填写1表示当天不达标就降级。",
			连续未带单天数: "0 表示关闭自动取消。此项仅保存天数，自动取消资格尚未启用。",
			"账户总权益区间(U)": "按带单员当前对应业务的账户总权益选择档位，不是累计充值额；合约和预测分开计算。开仓占用资金不直接扣除权益，资金转入、转出及交易盈亏会改变权益。资金转出或亏损使名额减少时，只限制新增用户，不影响已有用户继续跟随后续新订单。",
			"档位起点(U)": "本档包含该起点、不包含下一档起点。修改后区间自动衔接；最低档固定从0开始。",
			基础跟单名额: "账户资金档位对应的基础人数，不是等级奖励。资金转出或亏损后按当前权益重新计算。已跟人数达到或超过新上限时，不再接收新人；已有用户不被移除，仍正常跟随后续新订单。人数低于新上限或补充资金后有空位，才可接收新人。最低档名额为0，任何等级都不能绕过这个新增门槛。",
			"7天成交额至少(U)": "最近7天本合约带单账户有效成交的开仓金额加平仓金额，不是保证金，不包含普通账户交易、挂单未成交、失败及模拟订单。重复成交回调只计一次。该金额由交易服务提供，原型不伪造实盘指标。",
			"跟单用户总权益至少(U)": "当前本业务真实跟单用户在对应跟单账户中的权益合计，不是带单员自己的资产，也不是累计入金。与右侧人数只需满足一个；两项都填0表示该等级不要求跟单规模。",
			或跟单人数至少: "当前本带单员、本业务未结束的真实跟随用户去重计数；暂停或退出处理中仍占名额，已结束与模拟不计。与用户总权益满足一项即可，交易额仍必须达标。",
			等级额外名额: "在资金基础名额上额外增加的人数。总额度＝基础名额＋等级额外名额；低于最低准入资金时总额度为0。资金转出或亏损后，已有跟单超出新额度时只限制新增用户；已有关系保留，后续新订单继续正常跟单。人数低于新上限或补充资金后有空位，再接收新人。",
			"最高分润比例(%)": "本等级的分润上限。实际分润比例由所属配置，受平台上限约束。已入账的历史账单不会重新计算。",
			"7天已结算下注额至少(U)": "最近7天本预测带单账户已正常开奖结算的真实下注本金，输赢都计本金；未开奖、退款取消、模拟订单、奖金及跟单用户重复复制不计。这里的初始金额是6MM试运营建议，不是Bitget预测规则。"
		}, Wt = (e) => e === "开启" ? D("开启", "On") : D("关闭", "Off"), Gt = (e) => new Date(e).toLocaleString(E.value ? "en-US" : "zh-CN", { timeZone: "Asia/Shanghai" });
		return (e, t) => (h(), c("section", {
			class: "management",
			"aria-busy": A.value || y(O)
		}, [A.value ? (h(), o(y(Ce), { key: 0 })) : _t.value ? (h(), c(i, { key: 1 }, [f(y(S), {
			type: "error",
			closable: !1,
			title: D("读取配置失败", "Unable to load settings")
		}, null, 8, ["title"]), f(y(C), {
			size: "sm",
			onClick: t[0] ||= (e) => I()
		}, {
			default: b(() => [d(v(D("重试", "Retry")), 1)]),
			_: 1
		})], 64)) : M.value?.target ? (h(), o(y(Se), {
			key: 3,
			class: te(["copy-config-form", { "copy-config-platform": H.value }]),
			model: N.value,
			onSubmit: x(Mt, ["prevent"])
		}, {
			default: b(() => [l("header", ke, [l("div", Ae, [H.value ? (h(), c("span", je, [f(y(fe), { size: 17 })])) : s("", !0), l("div", null, [l("h2", null, [d(v(Dt.value) + " ", 1), W.value ? (h(), o(y(T), {
				key: 0,
				content: $.带单员等级
			}, {
				default: b(({ triggerAttrs: e }) => [l("span", m(e, {
					class: "hint",
					tabindex: "0",
					"aria-label": "带单员等级说明",
					onClick: t[1] ||= x(() => {}, ["stop"])
				}), "?", 16)]),
				_: 1
			}, 8, ["content"])) : s("", !0)]), l("p", null, v(Ot.value), 1)])]), l("div", Me, [
				l("span", Ne, v(L.value ? D("有未保存的修改", "Unsaved changes") : j.value || D("没有未保存的修改", "No unsaved changes")), 1),
				f(y(C), {
					disabled: y(O) || !L.value,
					onClick: jt
				}, u({
					default: b(() => [d(v(D("重置修改", "Reset changes")), 1)]),
					_: 2
				}, [H.value ? {
					name: "icon",
					fn: b(() => [f(y(ue), { size: 14 })]),
					key: "0"
				} : void 0]), 1032, ["disabled"]),
				f(y(C), {
					variant: "primary",
					"native-type": "submit",
					loading: y(O),
					disabled: !q.value || R(q.value)
				}, u({
					default: b(() => [d(v(D("保存当前配置", "Save settings")), 1)]),
					_: 2
				}, [H.value ? {
					name: "icon",
					fn: b(() => [f(y(de), { size: 14 })]),
					key: "0"
				} : void 0]), 1032, ["loading", "disabled"])
			])]), l("div", Pe, [
				B.value ? (h(), o(y(S), {
					key: 0,
					type: "error",
					closable: !1,
					title: B.value
				}, null, 8, ["title"])) : s("", !0),
				y(k) ? (h(), o(y(S), {
					key: 1,
					type: "error",
					closable: !1,
					title: D("未确认保存，请核对权限与版本。原内容重试沿用请求号。", "Save unconfirmed. Retry unchanged to reuse the request ID.")
				}, {
					default: b(() => [f(y(C), {
						size: "sm",
						onClick: t[2] ||= (e) => z.value = {
							prompt: D("放弃修改并重新读取？", "Discard and reload?"),
							action: () => I(M.value?.target || void 0)
						}
					}, {
						default: b(() => [d(v(D("重新读取", "Reload")), 1)]),
						_: 1
					})]),
					_: 1
				}, 8, ["title"])) : s("", !0),
				(h(!0), c(i, null, _(M.value.sections, (e) => (h(), c(i, { key: e.id }, [e.pending ? (h(), o(y(S), {
					key: 0,
					type: "info",
					closable: !1,
					title: y(r)(e.id, E.value) + " · " + D("已有待生效版本", "Scheduled") + " " + Gt(e.pending) + " (UTC+8)"
				}, null, 8, ["title"])) : s("", !0)], 64))), 128)),
				W.value && K.value.limits ? (h(), c("section", Fe, [l("h3", null, v(D("降级与资格规则", "Downgrade and eligibility")), 1), l("div", Ie, [(h(), c(i, null, _(["DowngradeDays", "InactiveDays"], (e) => (h(), c(i, { key: e }, [J("limits", e) ? (h(), c("label", Le, [
					d(v(e === "DowngradeDays" ? D("连续不达标天数", "Consecutive days below grade") : y(r)(e, E.value)) + " ", 1),
					f(y(T), { content: $[e === "DowngradeDays" ? "连续不达标天数" : y(r)(e, !1)] }, {
						default: b(({ triggerAttrs: n }) => [l("span", m({ ref_for: !0 }, n, {
							class: "hint",
							tabindex: "0",
							"aria-label": (e === "DowngradeDays" ? "连续不达标天数" : y(r)(e, !1)) + "说明",
							onClick: t[3] ||= x(() => {}, ["stop"])
						}), "?", 16, Re)]),
						_: 2
					}, 1032, ["content"]),
					f(y(w), m({ size: "sm" }, { ref_for: !0 }, Z("limits", e)), null, 16)
				])) : s("", !0)], 64))), 64))])])) : s("", !0),
				W.value || M.value.targets.length > 1 ? (h(), c(i, { key: 3 }, [H.value ? (h(), o(y(we), {
					key: 0,
					size: "lg",
					"aria-label": D("业务", "Product"),
					"model-value": F.value,
					options: bt.value,
					disabled: y(O),
					"onUpdate:modelValue": Tt
				}, null, 8, [
					"aria-label",
					"model-value",
					"options",
					"disabled"
				])) : (h(), o(y(De), {
					key: 1,
					type: "line",
					"model-value": F.value,
					"onUpdate:modelValue": Tt
				}, {
					default: b(() => [(h(!0), c(i, null, _(bt.value, (e) => (h(), o(y(Te), {
						key: e.value,
						name: e.value,
						label: e.label,
						disabled: e.disabled || y(O)
					}, null, 8, [
						"name",
						"label",
						"disabled"
					]))), 128))]),
					_: 1
				}, 8, ["model-value"]))], 64)) : s("", !0),
				!W.value && K.value[Q.value] ? (h(), c(i, { key: 4 }, [l("section", ze, [
					l("h3", null, [d(v(U.value ? D("业务总控", "Trading controls") : D("申请与审核", "Applications and review")) + " ", 1), f(y(T), { content: $[U.value ? "业务总控" : "申请与审核"] }, {
						default: b(({ triggerAttrs: e }) => [l("span", m(e, {
							class: "hint",
							tabindex: "0",
							"aria-label": (U.value ? "业务总控" : "申请与审核") + "说明",
							onClick: t[4] ||= x(() => {}, ["stop"])
						}), "?", 16, Be)]),
						_: 1
					}, 8, ["content"])]),
					l("div", Ve, [(h(!0), c(i, null, _(Nt.value, ([e, r, ee, i]) => (h(), c("div", {
						key: e,
						class: "copy-config-field switch-line"
					}, [
						H.value ? (h(), c("span", He, [(h(), o(ie(i), { size: 16 }))])) : s("", !0),
						l("div", null, [l("strong", null, [d(v(r) + " ", 1), f(y(T), { content: $[e === "ManualReview" ? "人工审核" : U.value ? "跟单总开关" : "接受申请"] }, {
							default: b(({ triggerAttrs: n }) => [l("span", m({ ref_for: !0 }, n, {
								class: "hint",
								tabindex: "0",
								"aria-label": (e === "ManualReview" ? "人工审核" : U.value ? "跟单总开关" : "接受申请") + "说明",
								onClick: t[5] ||= x(() => {}, ["stop"])
							}), "?", 16, Ue)]),
							_: 2
						}, 1032, ["content"])]), l("small", null, v(ee), 1)]),
						typeof N.value[Q.value][e] == "boolean" ? (h(), o(n, {
							key: 1,
							label: r,
							t: Wt,
							disabled: !Y(Q.value, e),
							value: N.value[Q.value][e] ? "开启" : "关闭",
							onChange: (t) => At(Q.value, e, t)
						}, null, 8, [
							"label",
							"disabled",
							"value",
							"onChange"
						])) : (h(), c("span", We, "—"))
					]))), 128))]),
					U.value ? (h(), c("p", Ge, v(D("已保存：", "Saved: ")) + v(Wt(K.value.business.values.Enabled ? "开启" : "关闭")) + v(D("；修改后保存生效。", " after saving.")), 1)) : s("", !0)
				]), U.value ? (h(), c(i, { key: 0 }, [
					l("section", Ke, [l("h3", null, v(D("真实跟单限制", "Live trading limits")), 1), l("div", qe, [(h(), c(i, null, _({
						MaxLeaders: "每位用户最多同时执行的带单员数",
						InsufficientDays: "连续资金不足(天)"
					}, (e, n) => l("label", { key: n }, [
						l("strong", null, [d(v(E.value ? y(r)(n, !0) : e) + " ", 1), f(y(T), { content: $[e] }, {
							default: b(({ triggerAttrs: n }) => [l("span", m({ ref_for: !0 }, n, {
								class: "hint",
								tabindex: "0",
								"aria-label": e + "说明",
								onClick: t[6] ||= x(() => {}, ["stop"])
							}), "?", 16, Je)]),
							_: 2
						}, 1032, ["content"])]),
						f(y(w), m({ ref_for: !0 }, Z("business", n)), null, 16),
						l("small", null, v(n === "MaxLeaders" ? D("按占用名额的带单员去重，待恢复不计入，不限制仓位或订单。", "Count distinct leaders using seats.") : D("释放后保留订阅及累计盈亏，不占执行名额，恢复时仍需检查资金、权限与名额。", "Released seats retain subscription history. Recheck limits before resuming.")), 1)
					])), 64))])]),
					l("section", Ye, [
						l("h3", null, v(D("模拟跟单设置", "Simulation settings")), 1),
						l("div", Xe, [l("div", Ze, [
							l("span", Qe, [f(y(oe), { size: 16 })]),
							l("div", null, [l("strong", null, [d(v(D("允许新建模拟项目", "Allow new simulations")) + " ", 1), f(y(T), { content: $.允许新建模拟项目 }, {
								default: b(({ triggerAttrs: e }) => [l("span", m(e, {
									class: "hint",
									tabindex: "0",
									"aria-label": "允许新建模拟项目说明",
									onClick: t[7] ||= x(() => {}, ["stop"])
								}), "?", 16)]),
								_: 1
							}, 8, ["content"])]), l("small", null, v(D("关闭仅停止新建，总开关关闭时，已有模拟项目也停止新增风险。", "Closing prevents new simulations.")), 1)]),
							f(n, {
								disabled: "",
								value: "—",
								t: (e) => e,
								label: D("允许新建模拟项目，未配置", "Simulation unavailable")
							}, null, 8, ["t", "label"])
						])]),
						l("div", $e, [(h(), c(i, null, _(["每个项目的初始模拟资金(U)", "每位用户同时模拟项目数"], (e, n) => l("label", { key: e }, [
							l("strong", null, [d(v(E.value ? ["Virtual funds per project (U)", "Simulations per user"][n] : e) + " ", 1), f(y(T), { content: $[e] }, {
								default: b(({ triggerAttrs: n }) => [l("span", m({ ref_for: !0 }, n, {
									class: "hint",
									tabindex: "0",
									"aria-label": e + "说明",
									onClick: t[8] ||= x(() => {}, ["stop"])
								}), "?", 16, et)]),
								_: 2
							}, 1032, ["content"])]),
							f(y(w), {
								disabled: "",
								placeholder: "—"
							}),
							l("small", null, v(n ? D("合约及三个预测玩法合计，结束后释放名额。", "Includes futures and prediction games.") : D("每个项目独立分配，合约及三个预测玩法的资金、盈亏分开。", "Separate virtual funds for each project.")), 1)
						])), 64))])
					]),
					l("section", tt, [
						l("h3", null, v(D("固定规则说明", "Rules")), 1),
						l("p", null, v(D("每日服务器时间00:00检查结算，先补回本次订阅的历史亏损，再对新增盈利分润。", "Daily settlement deducts previous losses before sharing new gains.")), 1),
						l("p", null, v(D("退出先停止新增，待交易、费用及应付分润处理后，余额按对应账户类型转回主账户。", "Exiting stops new trades. Remaining funds return after settlement.")), 1),
						(h(!0), c(i, null, _(Ut.value, ([e, t]) => (h(), c("details", { key: e }, [l("summary", null, v(e), 1), l("p", null, v(t), 1)]))), 128))
					])
				], 64)) : (h(), c(i, { key: 1 }, [(h(), c(i, null, _(yt, (e) => l("section", {
					key: e,
					class: "copy-config-section",
					"data-product": e
				}, [
					l("h3", null, [d(v(y(r)(e, E.value)) + v(D("申请条件", " application criteria")) + " ", 1), f(y(T), { content: $[e === "PREDICTION" ? "预测申请条件" : "合约申请条件"] }, {
						default: b(({ triggerAttrs: n }) => [l("span", m({ ref_for: !0 }, n, {
							class: "hint",
							tabindex: "0",
							"aria-label": (e === "PREDICTION" ? "预测申请条件" : "合约申请条件") + "说明",
							onClick: t[9] ||= x(() => {}, ["stop"])
						}), "?", 16, rt)]),
						_: 2
					}, 1032, ["content"])]),
					l("div", it, [(h(!0), c(i, null, _(Pt.value, ([t, n, r]) => (h(), c("div", {
						key: t,
						class: "copy-condition"
					}, [
						f(y(_e), {
							label: n,
							disabled: F.value !== e,
							readonly: !Y("application", t),
							"model-value": F.value === e && N.value.application[t] != null,
							"onUpdate:modelValue": (e) => X("application", t, e ? "" : null)
						}, null, 8, [
							"label",
							"disabled",
							"readonly",
							"model-value",
							"onUpdate:modelValue"
						]),
						d(" " + v(D("至少", "At least")) + " ", 1),
						F.value === e ? (h(), o(y(w), m({
							key: 1,
							size: "sm"
						}, { ref_for: !0 }, Z("application", t, n), { disabled: !Y("application", t) || N.value.application[t] == null }), null, 16, ["disabled"])) : (h(), o(y(w), {
							key: 0,
							size: "sm",
							disabled: "",
							placeholder: "—",
							"aria-label": n
						}, null, 8, ["aria-label"])),
						d(" " + v(r), 1)
					]))), 128))]),
					l("small", null, v(D("勾选后检查该条件，未勾选不检查。", "Only checked conditions apply.")), 1)
				], 8, nt)), 64)), l("section", at, [
					l("h3", null, v(D("重新申请", "Reapplication")), 1),
					l("div", ot, [l("label", null, [
						d(v(D("被拒后再次申请间隔(天)", "Wait after rejection (days)")) + " ", 1),
						f(y(T), { content: $["被拒后再次申请间隔(天)"] }, {
							default: b(({ triggerAttrs: e }) => [l("span", m(e, {
								class: "hint",
								tabindex: "0",
								"aria-label": "被拒后再次申请间隔(天)说明",
								onClick: t[10] ||= x(() => {}, ["stop"])
							}), "?", 16)]),
							_: 1
						}, 8, ["content"]),
						f(y(w), m({ size: "sm" }, Z("application", "ReapplyDays")), null, 16)
					])]),
					l("small", null, v(D("从拒绝时间起计算，0表示可以立即重申。", "Zero allows immediate reapplication after rejection.")), 1)
				])], 64))], 64)) : s("", !0),
				W.value ? (h(), c(i, { key: 5 }, [
					l("p", st, v(G.value ? D("仅影响预测，三个预测玩法共用此配置", "Applies to all three prediction games") : D("仅影响合约的基础名额、等级条件与奖励", "Applies to futures only")), 1),
					l("section", ct, [
						l("h3", null, v(D("资金对应基础名额", "Base seats by equity")), 1),
						f(y(Ee), {
							columns: zt.value,
							data: Lt.value,
							"row-key": "i"
						}, u({
							"cell-range": b(({ row: e }) => [d(v(Rt(Number(e.i))), 1)]),
							_: 2
						}, [_(zt.value, (e) => ({
							name: `header-${e.key}`,
							fn: b(({ column: n }) => [d(v(n.title) + " ", 1), f(y(T), { content: $[{
								range: "账户总权益区间(U)",
								Start: "档位起点(U)",
								Base: "基础跟单名额"
							}[e.key]] }, {
								default: b(({ triggerAttrs: n }) => [l("span", m(n, {
									class: "hint",
									tabindex: "0",
									"aria-label": {
										range: "账户总权益区间(U)",
										Start: "档位起点(U)",
										Base: "基础跟单名额"
									}[e.key] + "说明",
									onClick: t[11] ||= x(() => {}, ["stop"])
								}), "?", 16, lt)]),
								_: 2
							}, 1032, ["content"])])
						})), _(["Start", "Base"], (e) => ({
							name: `cell-${e}`,
							fn: b(({ row: t }) => [f(y(w), m({ size: "sm" }, Z("capacity", e + "." + t.i), { readonly: t.i === 1 && e === "Start" && K.value.capacity?.values["Start.1"] != null }), null, 16, ["readonly"])])
						}))]), 1032, ["columns", "data"]),
						l("small", null, v(D("总名额＝本业务基础名额＋本业务等级额外名额。基础名额为0时不招新。", "Base seats plus grade bonus. Zero base seats prevent new followers.")), 1)
					]),
					l("section", ut, [
						l("h3", null, v(D("等级条件与额外奖励", "Grade criteria and bonuses")), 1),
						f(y(Ee), {
							columns: Bt.value,
							data: Ft.value,
							"row-key": "key"
						}, u({
							"cell-name": b(({ row: e }) => [l("span", ft, [(h(), o(ie(It[String(e.key)] || y(pe)), { size: 17 })), d(v(y(r)(String(e.key), E.value)), 1)])]),
							_: 2
						}, [_(Bt.value.slice(1), (e, n) => ({
							name: `header-${e.key}`,
							fn: b(({ column: e }) => [d(v(e.title) + " ", 1), f(y(T), { content: $[[
								G.value ? "7天已结算下注额至少(U)" : "7天成交额至少(U)",
								"跟单用户总权益至少(U)",
								"或跟单人数至少",
								"等级额外名额",
								"最高分润比例(%)"
							][n]] }, {
								default: b(({ triggerAttrs: e }) => [l("span", m(e, {
									class: "hint",
									tabindex: "0",
									"aria-label": [
										G.value ? "7天已结算下注额至少(U)" : "7天成交额至少(U)",
										"跟单用户总权益至少(U)",
										"或跟单人数至少",
										"等级额外名额",
										"最高分润比例(%)"
									][n] + "说明",
									onClick: t[12] ||= x(() => {}, ["stop"])
								}), "?", 16, dt)]),
								_: 2
							}, 1032, ["content"])])
						})), _(Bt.value.slice(1), (e) => ({
							name: `cell-${e.key}`,
							fn: b(({ row: t }) => [f(y(w), m({ size: "sm" }, Vt(String(t.id), String(t.key), e.key, e.title)), null, 16)])
						}))]), 1032, ["columns", "data"]),
						l("small", null, v(D("交易额必须达标，权益与人数满足一项即可，两项都填0表示不要求。模拟数据不计入评定。", "Meet the volume threshold and either equity or follower criteria. Simulated trades are excluded.")), 1)
					])
				], 64)) : s("", !0),
				Ht.value.length ? (h(), o(y(ve), {
					key: 6,
					"model-value": V.value,
					"onUpdate:modelValue": t[13] ||= (e) => V.value = Array.isArray(e) ? e : [e]
				}, {
					default: b(() => [f(y(ye), {
						name: "more",
						title: D("其他设置", "Additional settings")
					}, {
						default: b(() => [(h(!0), c(i, null, _(Ht.value, (e) => (h(), c("div", {
							key: e.id,
							class: "extras"
						}, [l("strong", null, v(y(r)(e.id, E.value)), 1), l("div", pt, [(h(!0), c(i, null, _(e.keys, (t) => (h(), c(i, { key: t }, [typeof e.values[t] == "boolean" ? (h(), o(y(_e), {
							key: 0,
							label: y(r)(t, E.value),
							readonly: R(e),
							"model-value": N.value[e.id][t] === !0,
							"onUpdate:modelValue": (n) => X(e.id, t, n === !0)
						}, null, 8, [
							"label",
							"readonly",
							"model-value",
							"onUpdate:modelValue"
						])) : (h(), c("label", mt, [d(v(y(r)(t, E.value)), 1), f(y(w), m({ size: "sm" }, { ref_for: !0 }, Z(e.id, t)), null, 16)]))], 64))), 128))])]))), 128))]),
						_: 1
					}, 8, ["title"])]),
					_: 1
				}, 8, ["model-value"])) : s("", !0)
			])]),
			_: 1
		}, 8, ["class", "model"])) : (h(), o(y(xe), {
			key: 2,
			description: D("暂无配置", "No settings")
		}, null, 8, ["description"])), f(y(be), {
			"model-value": !!z.value,
			title: D("确认修改", "Confirm changes"),
			width: 420,
			"onUpdate:modelValue": t[15] ||= (e) => !e && (z.value = void 0)
		}, {
			footer: b(() => [f(y(C), { onClick: t[14] ||= (e) => z.value = void 0 }, {
				default: b(() => [d(v(D("取消", "Cancel")), 1)]),
				_: 1
			}), f(y(C), {
				variant: "primary",
				onClick: wt
			}, {
				default: b(() => [d(v(D("确认", "Confirm")), 1)]),
				_: 1
			})]),
			default: b(() => [d(v(z.value?.prompt) + " ", 1)]),
			_: 1
		}, 8, ["model-value", "title"])], 8, Oe));
	}
}), [["__scopeId", "data-v-7fe9eb99"]]);
//#endregion
export { ht as default };

//# sourceMappingURL=ManagementSettings-tSJ65HRn.js.map