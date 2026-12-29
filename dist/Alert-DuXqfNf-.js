import { Fragment as e, Teleport as t, TransitionGroup as n, computed as r, createApp as i, createBlock as a, createCommentVNode as o, createElementBlock as s, createElementVNode as c, createTextVNode as l, createVNode as u, defineComponent as d, h as f, inject as p, isRef as m, mergeProps as h, nextTick as g, normalizeClass as _, onBeforeUnmount as v, onMounted as y, openBlock as b, reactive as ee, ref as x, renderList as S, renderSlot as C, toDisplayString as w, toRaw as T, toValue as E, unref as D, useAttrs as te, useId as O, watch as k } from "vue";
//#region src/locales/en-US.ts
var A = {
	name: "en-US",
	messages: {
		assetBalanceReport: {
			day: "Daily",
			month: "Monthly",
			period: "Period",
			dateRange: "Report date range",
			sourceName: "Source name",
			sourceType: "Source type",
			sourceSearchPlaceholder: "Source name / ID",
			merchant: "Merchant",
			tenant: "White label",
			platform: "Platform",
			statDate: "Report date",
			currency: "Currency",
			allCurrencies: "All currencies",
			accountType: "Account type",
			fundingAccount: "Funding account",
			contractAccount: "Contract account",
			fundedUsers: "Funded users",
			opening_total: "Opening total",
			closing_total: "Closing total",
			period_net_change: "Net change",
			closing_available: "Available",
			closing_occupied: "Occupied",
			status: "Status",
			processing: "Processing",
			completed: "Completed",
			partial: "Incomplete",
			utcHelp: "UTC daily balance snapshots. Monthly opening and closing use the first and last snapshot, not a sum. The current day or month is processing; all other periods are completed.",
			tableAria: "Asset balance report",
			loadFailed: "Could not load asset balances"
		},
		platformTradeSummaryReport: {
			day: "Daily",
			month: "Monthly",
			period: "Period",
			dateRange: "Report date range",
			sourceName: "Source name",
			sourceType: "Source type",
			sourceSearchPlaceholder: "Source name / ID",
			merchant: "Merchant",
			tenant: "White label",
			platform: "Platform",
			statDate: "Report date",
			total_trading_user_count: "Distinct trading users",
			trading_user_count: "Futures trading users",
			contract_trade_count: "Futures fills",
			contract_trade_amount: "Futures volume (U)",
			prediction_trading_user_count: "Prediction users",
			prediction_valid_order_count: "Valid prediction orders",
			prediction_valid_stake_amount: "Valid prediction stakes (U)",
			status: "Status",
			processing: "Processing",
			completed: "Completed",
			partial: "Incomplete",
			tableAria: "Platform trade summary",
			loadFailed: "Could not load the platform trade summary"
		},
		platformPnlReport: {
			day: "Daily",
			month: "Monthly",
			period: "Period",
			dateRange: "Report date range",
			sourceName: "Source name",
			sourceType: "Source type",
			sourceSearchPlaceholder: "Source name / ID",
			merchant: "Merchant",
			tenant: "White label",
			platform: "Platform",
			statDate: "Report date",
			contract_trade_pnl: "Contract trading PnL (U)",
			contract_trading_fee_income: "Contract trading fee income (U)",
			contract_liquidation_fee_income: "Liquidation fee income (U)",
			platform_funding_fee_net: "Net platform funding fees (U)",
			contract_total_pnl: "Total contract PnL (U)",
			prediction_business_pnl: "Prediction business PnL (U)",
			total_pnl: "Total PnL (U)",
			status: "Status",
			processing: "Processing",
			completed: "Completed",
			partial: "Incomplete",
			tableAria: "Platform PnL summary",
			utcHelp: "UTC calendar day / month. The current day or month is processing; all other periods are completed. Platform, white-label and merchant totals overlap.",
			loadFailed: "Could not load the platform PnL report"
		},
		futuresFeeReport: {
			day: "Daily",
			month: "Monthly",
			period: "Period",
			symbol: "Contract",
			allSymbols: "All contracts",
			dateRange: "Report date range",
			sourceId: "Source",
			sourceName: "Source name",
			sourceType: "Source type",
			sourceSearchPlaceholder: "Source name / ID",
			merchant: "Merchant",
			tenant: "White label",
			platform: "Platform",
			statDate: "Report date",
			fee_user_count: "Charged users",
			fee_count: "Fee charges",
			maker_trade_amount: "Maker trade amount (U)",
			taker_trade_amount: "Taker trade amount (U)",
			maker_handling_fee: "Maker fees (U)",
			taker_handling_fee: "Taker fees (U)",
			total_handling_fee: "Total fees (U)",
			status: "Status",
			processing: "Processing",
			completed: "Completed",
			partial: "Incomplete",
			tableAria: "Trading fee report",
			utcHelp: "Simulated users, USDT settlement, UTC calendar days / months. Total fees are Maker plus Taker handling fees, not commissions.",
			usersHelp: "Distinct users with non-zero fee records; monthly users are deduplicated across days. Merchant totals overlap white-label totals and must not be added.",
			loadFailed: "Could not load the trading fee report"
		},
		futuresRiskReport: {
			day: "Daily",
			month: "Monthly",
			period: "Period",
			symbol: "Contract",
			allSymbols: "All contracts",
			dateRange: "Report date range",
			sourceId: "Source",
			sourceName: "Source name",
			sourceType: "Source type",
			sourceSearchPlaceholder: "Source name / ID",
			merchant: "Merchant",
			tenant: "White label",
			platform: "Platform",
			statDate: "Report date",
			liquidation_user_count: "Liquidated users",
			liquidation_count: "Liquidations",
			liquidation_position_amount: "Liquidated position amount (U)",
			liquidation_trade_amount: "Liquidated trade amount (U)",
			liquidation_realized_pnl: "User liquidation PnL (U)",
			liquidation_fee: "Liquidation fees (U)",
			bankruptcy_count: "Bankruptcies",
			bankruptcy_loss: "Bankruptcy loss (U)",
			uncollected_liquidation_fee: "Uncollected liquidation fees (U)",
			uncollected_trading_fee: "Uncollected trading fees (U)",
			status: "Status",
			processing: "Processing",
			completed: "Completed",
			partial: "Incomplete",
			tableAria: "Liquidation report",
			utcHelp: "Simulated users, USDT settlement, UTC calendar days / months.",
			usersHelp: "Distinct liquidated users in each period; monthly users are deduplicated across days. Merchant totals overlap white-label totals and must not be added.",
			loadFailed: "Could not load the liquidation report"
		},
		futuresUserNetPnlReport: {
			day: "Daily",
			month: "Monthly",
			period: "Period",
			dateRange: "Report date range",
			sourceName: "Source name",
			sourceType: "Source type",
			sourceSearchPlaceholder: "Source name / ID",
			merchant: "Merchant",
			tenant: "White label",
			platform: "Platform",
			statDate: "Report date",
			settled_user_count: "Settled users",
			profitable_user_count: "Profitable users",
			losing_user_count: "Losing users",
			breakeven_user_count: "Break-even users",
			close_order_count: "Closed orders",
			close_amount: "Closed amount (U)",
			realized_pnl: "Realized PnL (U)",
			trading_fee: "Trading fees (U)",
			funding_fee: "Net funding fees (U)",
			liquidation_fee: "Liquidation fees (U)",
			true_net_pnl: "True net PnL (U)",
			status: "Status",
			processing: "Processing",
			completed: "Completed",
			partial: "Incomplete",
			tableAria: "User net PnL report",
			utcHelp: "UTC calendar days / months; display timezone does not change reporting boundaries.",
			usersHelp: "Daily users are distinct; monthly users are summed daily counts (user-days). Platform, white-label, and merchant totals overlap.",
			loadFailed: "Could not load the user net PnL report"
		},
		futuresPositionReport: {
			day: "Daily",
			month: "Monthly",
			period: "Period",
			symbol: "Contract",
			allSymbols: "All contracts",
			dateRange: "Report date range",
			sourceId: "Source",
			sourceName: "Source name",
			sourceType: "Source type",
			sourceSearchPlaceholder: "Source name / ID",
			merchant: "Merchant",
			tenant: "White label",
			platform: "Platform",
			statDate: "Report date",
			position_user_count: "Position users",
			long_position_user_count: "Long users",
			short_position_user_count: "Short users",
			long_position_amount: "Long notional (U)",
			short_position_amount: "Short notional (U)",
			closing_position_amount: "Position notional (U)",
			occupied_margin: "Occupied margin (U)",
			unrealized_pnl: "Unrealized PnL (U)",
			average_leverage: "Avg. leverage",
			status: "Status",
			processing: "Processing",
			completed: "Completed",
			partial: "Incomplete",
			tableAria: "Position report",
			utcHelp: "UTC daily position snapshots. Monthly rows use the latest available daily snapshot, not a sum.",
			usersHelp: "Distinct users in each snapshot. Merchant and white-label totals overlap and must not be added.",
			loadFailed: "Could not load the position report"
		},
		futuresPnlReport: {
			day: "Daily",
			month: "Monthly",
			period: "Period",
			symbol: "Contract",
			allSymbols: "All contracts",
			dateRange: "Report date range",
			sourceId: "Source",
			sourceName: "Source name",
			sourceType: "Source type",
			sourceSearchPlaceholder: "Source name / ID",
			merchant: "Merchant",
			tenant: "White label",
			platform: "Platform",
			statDate: "Report date",
			trading_user_count: "Trading users",
			profitable_user_count: "Winning users",
			losing_user_count: "Losing users",
			trade_amount: "Trade amount (U)",
			profit_amount: "Profit amount (U)",
			loss_amount: "Loss amount (U)",
			net_pnl: "User net PnL (U)",
			status: "Status",
			processing: "Processing",
			completed: "Completed",
			tableAria: "Futures PnL report",
			loadFailed: "Could not load the futures PnL report"
		},
		futuresFundingFeeReport: {
			day: "Daily",
			month: "Monthly",
			period: "Period",
			symbol: "Contract",
			allSymbols: "All contracts",
			dateRange: "Report date range",
			sourceId: "Source",
			sourceName: "Source name",
			sourceType: "Source type",
			sourceSearchPlaceholder: "Source name / ID",
			merchant: "Merchant",
			tenant: "White label",
			platform: "Platform",
			statDate: "Report date",
			funding_settlement_user_count: "Settlement users",
			funding_settlement_position_amount: "Settled position amount (U)",
			funding_settlement_count: "Settlements",
			funding_fee_income: "Funding income (U)",
			funding_fee_expense: "Funding expense (U)",
			funding_fee_net_income: "Net funding income (U)",
			funding_fee_net_income_rate: "Net funding rate",
			status: "Status",
			processing: "Processing",
			completed: "Completed",
			partial: "Incomplete",
			tableAria: "Funding fee report",
			utcHelp: "UTC calendar days / months. Display timezone does not change reporting boundaries.",
			usersHelp: "Distinct settlement users in the period; monthly users are deduplicated across days. Merchant totals overlap white-label totals and must not be added together.",
			loadFailed: "Could not load the funding fee report"
		},
		futuresTradeReport: {
			day: "Daily",
			month: "Monthly",
			period: "Period",
			symbol: "Contract",
			allSymbols: "All contracts",
			dateRange: "Report date range",
			sourceId: "Source",
			sourceName: "Source name",
			sourceType: "Source type",
			allSources: "Merchants / white labels",
			merchant: "Merchant",
			tenant: "White label",
			platform: "Platform",
			sourceSearchPlaceholder: "Source name / ID",
			statDate: "Report date",
			trading_user_count: "Trading users",
			order_count: "Orders",
			order_amount: "Order amount (U)",
			filled_order_count: "Filled orders",
			fill_count: "Trades",
			trade_amount: "Trade amount (U)",
			cancel_order_count: "Cancellations",
			cancel_amount: "Cancelled amount (U)",
			amount_fill_rate: "Amount fill rate",
			status: "Status",
			processing: "Processing",
			completed: "Completed",
			partial: "Incomplete",
			tableAria: "Futures trading report",
			utcHelp: "UTC calendar days / months. Display timezone does not change reporting boundaries.",
			usersHelp: "Distinct users with trades in the period; monthly users are deduplicated across days. Merchant totals overlap white-label totals and must not be added together.",
			loadFailed: "Could not load the futures trading report"
		},
		userDailyReport: {
			day: "Daily",
			month: "Monthly",
			period: "Period",
			dateRange: "Report date range",
			statDate: "Report date",
			sourceId: "Source",
			sourceName: "Source name",
			sourceType: "Source type",
			sourceSearchPlaceholder: "Source name / ID",
			merchant: "Merchant",
			tenant: "White label",
			platform: "Platform",
			initial_user_count: "Opening users",
			new_user_count: "New users",
			transfer_in_user_count: "Transfer-in users",
			transfer_in_conversion_rate: "Transfer-in rate",
			transfer_in_amount: "Transfer-in amount (U)",
			transfer_out_user_count: "Transfer-out users",
			transfer_out_amount: "Transfer-out amount (U)",
			active_user_count: "Active users",
			active_rate: "Active rate",
			total_trading_user_count: "Total trading users",
			trading_user_count: "Contract trading users",
			prediction_trading_user_count: "Prediction trading users",
			status: "Status",
			processing: "Processing",
			completed: "Completed",
			tableAria: "User report",
			utcHelp: "UTC calendar days / months. Display timezone does not change reporting boundaries.",
			scopeHelp: "Platform and white-label totals roll up the existing merchant user reports; unassigned direct users are not included. Merchant and white-label totals overlap.",
			loadFailed: "Could not load the user report"
		},
		predictionUserPnlReport: {
			playType: "Play type",
			allPlays: "All plays",
			grid: "Grid",
			highLow: "High/Low",
			upDown: "Up/Down",
			symbol: "Contract",
			allSymbols: "All contracts",
			dateRange: "Report date range",
			sourceId: "Source",
			sourceName: "Source name",
			sourceType: "Source type",
			sourceSearchPlaceholder: "Source name / ID",
			merchant: "Merchant",
			tenant: "White label",
			platform: "Platform",
			statDate: "Report date",
			trading_user_count: "Trading users",
			profitable_user_count: "Winning users",
			losing_user_count: "Losing users",
			breakeven_user_count: "Even users",
			order_count: "Orders",
			win_order_count: "Wins",
			lose_order_count: "Losses",
			refund_order_count: "Refunds",
			stake_amount: "Stake (U)",
			return_amount: "Return (U)",
			user_net_pnl: "User net PnL (U)",
			platform_pnl: "Platform PnL (U)",
			payout_rate: "Payout rate",
			status: "Status",
			processing: "Processing",
			completed: "Completed",
			partial: "Incomplete",
			tableAria: "Prediction user PnL report",
			utcHelp: "UTC calendar days; trading users are deduplicated per source, date, play and contract.",
			loadFailed: "Could not load the prediction user PnL report"
		},
		alert: { close: "Close alert" },
		appHeader: {
			account: "Account",
			accountMenu: "Account menu",
			accountMenuFor: (e) => `Account menu: ${e}`,
			applicationNavigation: "Application navigation",
			ariaLabel: "Application header",
			closeNavigation: "Close navigation menu",
			collapseMenu: "Collapse menu",
			expandMenu: "Expand menu",
			identityMenu: (e) => `Identity menu: ${e}`,
			keyMetrics: "Key metrics",
			openNavigation: "Open navigation menu",
			switchToDark: "Switch to dark theme",
			switchToLight: "Switch to light theme"
		},
		autocomplete: {
			loadFailed: "Failed to load suggestions",
			loading: "Loading",
			noMatches: "No matching results",
			querying: "Searching…"
		},
		badge: {
			notifications: (e) => `${e} notifications`,
			status: "Status"
		},
		richTextEditor: {
			label: "Rich text editor",
			toolbar: "Editor toolbar",
			placeholder: "Write something…",
			blockType: "Paragraph format",
			paragraph: "Paragraph",
			heading: (e) => `Heading ${e}`,
			undo: "Undo",
			redo: "Redo",
			bold: "Bold",
			italic: "Italic",
			underline: "Underline",
			strike: "Strikethrough",
			code: "Inline code",
			bulletList: "Bullet list",
			orderedList: "Ordered list",
			blockquote: "Quote",
			codeBlock: "Code block",
			alignLeft: "Align left",
			alignCenter: "Align center",
			alignRight: "Align right",
			link: "Link",
			unlink: "Remove link",
			image: "Insert image",
			imageAlt: "Alternative text",
			table: "Insert table",
			horizontalRule: "Horizontal rule",
			clearFormatting: "Clear formatting",
			html: "HTML source",
			color: "Text color",
			url: "URL",
			invalidUrl: "Enter a valid http, https, mailto, tel, or site-relative URL",
			invalidImageUrl: "Enter a valid http, https, or site-relative image URL",
			tableTools: "Table actions",
			addRow: "Insert row below",
			deleteRow: "Delete row",
			addColumn: "Insert column after",
			deleteColumn: "Delete column",
			deleteTable: "Delete table",
			characters: (e) => `${e} characters`
		},
		common: {
			cancel: "Cancel",
			clear: "Clear",
			close: "Close",
			confirm: "Confirm",
			copy: "Copy",
			copied: "Copied",
			collapse: "Collapse",
			expand: "Expand",
			loading: "Loading…",
			noData: "No data",
			query: "Search",
			reset: "Reset",
			retry: "Retry"
		},
		datePicker: {
			chooseDate: "Select date",
			chooseDateRange: "Select date range",
			monthTitle: (e, t) => `${e}-${String(t).padStart(2, "0")}`,
			nextMonth: "Next month",
			nextYear: "Next year",
			panel: "Date picker",
			previousMonth: "Previous month",
			previousYear: "Previous year",
			weekdaysMondayFirst: [
				"Mon",
				"Tue",
				"Wed",
				"Thu",
				"Fri",
				"Sat",
				"Sun"
			],
			weekdaysSundayFirst: [
				"Sun",
				"Mon",
				"Tue",
				"Wed",
				"Thu",
				"Fri",
				"Sat"
			]
		},
		dateRangePicker: {
			chooseEndDate: "Select an end date",
			chooseRange: "Select date range",
			clear: "Clear",
			confirm: "Apply",
			incompleteRange: "Select a start and end date",
			last30Days: "Last 30 days",
			last7Days: "Last 7 days",
			lastMonth: "Last month",
			range: (e, t) => `${e} to ${t}`,
			shortcuts: "Date range shortcuts",
			thisMonth: "This month",
			today: "Today",
			yesterday: "Yesterday"
		},
		deleteConfirm: {
			target: "Target: ",
			cancel: "Cancel",
			confirm: "Delete"
		},
		dialog: {
			close: "Close dialog",
			label: "Dialog"
		},
		dropdown: { moreActions: "More actions" },
		filterDrawer: {
			appliedFilters: "APPLIED FILTERS",
			activeCount: (e) => `${e} active`,
			activeFilterCount: (e) => `${e} active filters`,
			conditions: (e) => `${e} conditions`,
			fieldCount: (e, t) => `${t ? `${t} · ` : ""}${e} filters`,
			filterMatrix: "FILTER MATRIX",
			moreFilters: "More filters",
			moreFiltersWithContext: (e) => `More filters: ${e}`,
			moreFiltersWithCount: (e) => `More filters (${e} active)`,
			title: "Filters",
			triggerWithCount: (e, t) => `${e}, ${t} active`
		},
		form: {
			field: "This field",
			invalid: "Validation failed",
			invalidFormat: "Invalid format",
			max: (e) => `Must not be greater than ${e}`,
			min: (e) => `Must not be less than ${e}`,
			required: (e) => `${e} is required`,
			wrongLength: (e) => `Length must be ${e}`
		},
		image: {
			closePreview: "Close image preview",
			image: "Image",
			loadFailed: "Image failed to load",
			loadFailedFor: (e) => `${e} failed to load`,
			next: "Next image",
			preview: "Image preview",
			previewActionFor: (e) => `Preview ${e}`,
			previewFor: (e) => `${e} preview`,
			previous: "Previous image"
		},
		ipLocation: {
			privateAddress: "Local/private address",
			unavailable: "Location unavailable"
		},
		input: {
			clear: "Clear input",
			decrease: "Decrease value",
			hidePassword: "Hide password",
			increase: "Increase value",
			showPassword: "Show password"
		},
		message: {
			close: "Close message",
			notifications: "Notifications"
		},
		messageBox: {
			input: "Input",
			invalidInput: "Invalid input",
			placeholder: "Enter a value",
			title: "Notice"
		},
		pageHeader: {
			back: "Back",
			breadcrumb: "Breadcrumb"
		},
		pagination: {
			currentPage: (e) => `Page ${e}`,
			jump: "Go to",
			jumpInput: "Page number",
			navigation: "Pagination",
			next: "Next page",
			page: "page",
			pageSize: "Items per page",
			pageSizeOption: (e) => `${e} / page`,
			previous: "Previous page",
			total: (e) => `${e} items`
		},
		proTable: {
			autoRefresh: (e) => `Auto refresh every ${e}s`,
			autoRefreshDisabled: "Auto refresh off",
			autoRefreshInterval: "Auto refresh interval",
			columns: "Columns",
			columnsMatrix: "COLUMN MATRIX",
			cachedData: "Showing data from the last successful load.",
			cachedDataAt: (e) => `Showing data from ${e}.`,
			clearFilters: "Clear filters",
			emptyDescription: "There is no data to display.",
			emptyTitle: "No records",
			errorDescription: "Data is temporarily unavailable. Try again later.",
			errorTitle: "Failed to load data",
			filterEmptyDescription: "Adjust the filters or reset them and search again.",
			filterEmptyTitle: "No matching results",
			loadFailedWithCachedData: (e) => `Refresh failed. Showing the last successful data: ${e}`,
			loadingDescription: "Preparing data for the current query.",
			loadingTitle: "Loading data",
			refresh: "Refresh",
			refreshData: "Refresh data",
			refreshFailed: "Refresh failed",
			refreshWithTime: (e) => `Refresh · Last updated ${e}`,
			requiredColumn: "REQUIRED",
			reload: "Reload",
			resetColumns: "Reset",
			showAllColumns: "Show all",
			showColumn: (e) => `Show ${e} column`,
			tableLabel: "Advanced data table"
		},
		proTablePagination: {
			emptySummary: (e) => `Page ${e}, no records`,
			summary: (e, t, n) => `Showing ${e}-${t}, page ${n}`
		},
		fundingOverview: {
			user: "User",
			userUid: "User UID",
			username: "Username",
			keywordPlaceholder: "User UID / username",
			fundingBalance: "Funding balance",
			contractEquity: "Contract equity",
			contractOccupied: "Contract occupied",
			totalAssets: "Total assets",
			lastChangedTime: "Last balance change",
			lastChangedTimeAll: "Last balance change: All",
			loadFailed: "Failed to load funding overview",
			tableAria: "User assets overview"
		},
		fundingAccounts: {
			accountBalance: "Account Balance",
			agent: "Agent",
			allAgents: "All agents",
			currency: "Currency",
			keywordPlaceholder: "User UID/Username",
			lastChangedTime: "Last balance change",
			lastChangedTimeAll: "Last balance change: All",
			loadFailed: "Failed to load funding accounts",
			tableAria: "Funding account data",
			user: "User",
			userUid: "User UID",
			username: "Username"
		},
		fundingChangeLogs: {
			agentTransferIn: "Partner Transfer In",
			agentTransferOut: "Partner Transfer Out",
			agent: "Agent",
			allAgents: "All agents",
			allGames: "All games",
			allTypes: "All types",
			balanceAfter: "Balance After",
			balanceBefore: "Balance Before",
			balanceChange: "Balance Change",
			businessId: "Related Business ID",
			frozenAmount: "Frozen Amount",
			game: "Game",
			gameGrid: "Grid Prediction",
			gameHighLow: "High/Low Prediction",
			gamePrediction: "Up/Down Prediction",
			gameUpDown: "Up/Down Prediction",
			keywordPlaceholder: "User UID/External ID/Username/Ledger ID",
			ledgerId: "Ledger ID",
			loadFailed: "Failed to load funding balance changes",
			tableAria: "Funding balance changes",
			time: "Time",
			timeAll: "Time range: All",
			type: "Type",
			typeDeposit: "User deposit",
			typePayout: "Prediction payout",
			typeRefund: "Prediction refund",
			typeStake: "Prediction stake debit",
			transferHoldCreated: "Transfer Hold",
			transferHoldReleased: "Failed Transfer Release",
			transferIn: "Transfer In",
			transferOut: "Transfer Out",
			user: "User",
			userUid: "User UID",
			username: "Username"
		},
		userPredictions: {
			agent: "Agent",
			allAgents: "All agents",
			allPlays: "All games",
			externalUserId: "External User ID",
			grid: "Grid Prediction",
			highLow: "High-Low Prediction",
			lastPredictionTime: "Last Prediction Time",
			lastPredictionTimeAll: "Last prediction time: All",
			loadFailed: "Failed to load user prediction data",
			loseOrders: "Losing Orders",
			netProfit30d: "30D User Net PnL (U)",
			orders30d: "30D Orders",
			pendingAmount: "Pending Amount (U)",
			pendingOrders: "Pending Orders",
			playType: "Game",
			refundOrders: "Refunded / Voided",
			return30d: "30D Return (U)",
			stake30d: "30D Stake (U)",
			tableAria: "User prediction statistics",
			upDown: "Up-Down Prediction",
			user: "User",
			userKeywordPlaceholder: "User UID / External User ID",
			userUid: "User UID",
			username: "Username",
			usernamePlaceholder: "Username",
			winOrders: "Winning Orders"
		},
		userContracts: {
			tableAria: "User contracts",
			filterTitle: "Filters",
			filterSubtitle: "User contracts",
			userUid: "User UID",
			username: "Username",
			externalUserId: "External user ID",
			positionStatus: "Position status",
			positionStatusAll: "All",
			hasPosition: "Has",
			noPosition: "None",
			identityKeyword: "User UID / External user ID",
			lastContractTime: "Last trade",
			lastContractTimeAll: "Last trade: all",
			walletBalance: "Wallet (U)",
			availableBalance: "Available (U)",
			positionAmount: "Position (U)",
			positionCount: "Positions",
			orderAmount: "Orders (U)",
			orderCount: "Orders",
			unrealizedPnl: "Unrealized PnL (U)",
			pnl30d: "30-day PnL (U)",
			fee30d: "30-day fees (U)",
			loadFailed: "Failed to load user contracts"
		},
		userMappings: {
			agent: "Agent",
			allAgents: "All agents",
			user: "User",
			keywordPlaceholder: "External user ID / User UID",
			mappingStatus: "Mapping status",
			allStatuses: "All statuses",
			normal: "Normal",
			processing: "Processing",
			abnormal: "Abnormal",
			exceptionType: "Exception type",
			allExceptions: "All exceptions",
			duplicateMapping: "Duplicate mapping",
			userNotFound: "User not found",
			signatureFailed: "Signature failed",
			syncFailed: "Sync failed",
			recentSyncTime: "Last synced",
			dateRange: "Select date range",
			mappingId: "Mapping ID",
			username: "Username",
			externalUserId: "External user ID",
			userUid: "User UID",
			tableAria: "User mappings",
			loadFailed: "Failed to load user mappings"
		},
		accountChangeLogs: {
			adminAdjust: "Admin transfer",
			adjustIsolatedMargin: "Adjust Isolated Margin",
			agentTransfer: "Agent transfer in",
			agentTransferAllOut: "Agent transfer out",
			all: "All",
			allTypes: "All types",
			amount: "Balance Change(U)",
			balanceAfter: "Balance After(U)",
			balanceBefore: "Balance Before(U)",
			changeType: "Type",
			deposit: "Deposit",
			endTime: "End Time",
			expense: "Expense",
			externalUserId: "External User ID",
			filterSubtitle: "Account Changes",
			filterTitle: "Filter",
			flowId: "Flow ID",
			fundingTransferIn: "Funding to Contract",
			fundingTransferOut: "Contract to Funding",
			fundingFeeExpense: "Funding Fee Expense",
			fundingFeeIncome: "Funding Fee Income",
			fundingFeeSettle: "Funding Fee Settlement",
			handlingFee: "Trading Fee",
			income: "Income",
			incomeDirection: "Direction",
			internal: "Internal",
			keyword: "User UID",
			keywordPlaceholder: "Enter user UID",
			liquidationFee: "Liquidation Fee",
			live: "Live",
			loadFailed: "Failed to load account changes",
			operation: "Actions",
			pnlFilterSubtitle: "PnL Flow",
			pnlTableAria: "PnL flow data",
			productCategory: "Product Category",
			productCategoryCrypto: "Cryptocurrency",
			realizedPnl: "Realized PnL",
			referenceId: "Reference ID",
			robot: "Robot",
			startTime: "Start Time",
			symbol: "Contract",
			symbolPlaceholder: "Symbol",
			tableAria: "Account change data",
			time: "Time",
			tradingFee: "Trading Fee",
			userType: "User Type",
			userUid: "User UID",
			username: "Username",
			viewDetail: "View details",
			withdraw: "Withdrawal"
		},
		marginChangeLogs: {
			all: "All",
			allTypes: "All Types",
			balanceAfter: "After(U)",
			balanceBefore: "Before(U)",
			balanceChange: "Margin Balance Change(U)",
			completed: "Completed",
			currency: "Currency",
			endTime: "End Time",
			filterSubtitle: "Margin Changes",
			filterTitle: "Filter",
			internal: "Internal",
			live: "Live",
			loadFailed: "Failed to load margin change records",
			robot: "Robot",
			startTime: "Start Time",
			status: "Status",
			tableAria: "Margin change records",
			time: "Time",
			transferAmount: "Transfer Amount",
			type: "Type",
			typeAgentTransfer: "Agent Transfer",
			typeAgentTransferAllOut: "Agent Transfer All Out",
			typeClosePosition: "Close Position",
			typeDeposit: "Deposit",
			typeFeeCommission: "Fee Commission",
			typeFundingFee: "Funding Fee",
			typeHandlingFee: "Handling Fee",
			typeLiquidation: "Liquidation",
			typeLiquidationFee: "Liquidation Fee",
			typeMarginDeposit: "Margin Deposit",
			typeMarginWithdraw: "Margin Withdraw",
			typeOpenPosition: "Open Position",
			typeRealizedPnl: "Realized PnL",
			typeReverseTransferIn: "Reverse Transfer In",
			typeReverseTransferOut: "Reverse Transfer Out",
			typeSimulatedReverseTransferIn: "Simulated Reverse Transfer In",
			typeSimulatedReverseTransferOut: "Simulated Reverse Transfer Out",
			typeSimulatedTransferAllOut: "Simulated Transfer All Out",
			typeSimulatedTransferIn: "Simulated Transfer In",
			typeSimulatedTransferOut: "Simulated Transfer Out",
			typeSystemDeduct: "System Deduct",
			typeSystemDeposit: "System Deposit",
			typeTransferAllOut: "Transfer All Out",
			typeTransferFreeze: "Transfer Freeze",
			typeTransferIn: "Transfer In",
			typeTransferInRollback: "Transfer In Rollback",
			typeTransferOut: "Transfer Out",
			typeTransferOutRollback: "Transfer Out Rollback",
			typeTransferRecharge: "Transfer Recharge",
			typeTransferRelease: "Transfer Release",
			typeTransferWithdraw: "Transfer Withdraw",
			typeUserTypeConvert: "User Type Convert",
			typeUserTypeConvertEquityCredit: "User Type Convert Net Equity Credit",
			typeUserTypeConvertEquityDebit: "User Type Convert Net Equity Debit",
			typeUserTypeConvertEstimatedCloseFee: "User Type Convert Estimated Close Fee Debit",
			typeWithdrawFreeze: "Withdraw Freeze",
			typeWithdrawRejectRefund: "Withdrawal Rejection Margin Refund",
			userType: "User Type",
			userUid: "User UID",
			username: "Username"
		},
		feeCommissions: {
			buy: "Buy",
			commissionAmount: "Commission(U)",
			cross: "Cross",
			endTime: "End Time",
			externalUserId: "External User ID",
			filledAmount: "Filled Amount(U)",
			filledPrice: "Average Price",
			filledQuantity: "Filled Quantity",
			filterSubtitle: "Fee Commissions",
			filterTitle: "Filters",
			handlingFee: "Handling Fee(U)",
			isolated: "Isolated",
			keyword: "Keyword",
			keywordPlaceholder: "User UID / external user ID / position or order ID",
			loadFailed: "Failed to load fee commission records",
			marginMode: "Margin Mode",
			marginModeAll: "Cross / Isolated",
			orderId: "Order ID",
			positionId: "Position / Order ID",
			roleAll: "Role",
			roleMaker: "Maker",
			roleTaker: "Taker",
			roleType: "Role",
			sell: "Sell",
			side: "Side",
			sideAll: "Buy / Sell",
			startTime: "Start Time",
			symbol: "Contract",
			symbolPlaceholder: "Symbol",
			tableAria: "Fee commission details",
			time: "Time",
			userUid: "User UID"
		},
		handlingFeeConfigs: {
			pendingConfirmation: "The previous fee change is awaiting confirmation. Retry it before making another change.",
			retryConfirmation: "Retry confirmation",
			scopedDeleteDescription: "Deleting this override restores the parent rate for the same VIP tier. Existing orders keep their locked rates.",
			actionFailed: "The action failed. Please try again.",
			add: "Add",
			agentId: "Agent ID",
			agentOwner: (e) => `Agent ID: ${e}`,
			cancel: "Cancel",
			cannotEdit: "Read only",
			confirm: "Confirm",
			confirmDelete: "Delete",
			createTitle: "Add fee configuration",
			deleteDescription: "This fee tier takes effect immediately after deletion and cannot be restored.",
			deleteMessage: "Delete this fee tier?",
			deleteTitle: "Delete fee configuration",
			edit: "Edit",
			editTitle: "Edit fee configuration",
			formNote: "Thresholds and fee rates are validated on save; the 30-day volume range excludes its upper bound.",
			level: "Tier",
			levelRequired: "Enter a tier",
			makerFee: "Maker Fee (%)",
			makerFeeInput: "Maker Fee",
			makerFeePlaceholder: "Enter the maker fee",
			makerFeeRequired: "Enter the maker fee",
			nonNegativeNumber: "Enter a valid non-negative number",
			operation: "Actions",
			owner: "Configuration owner",
			platformDefault: "Platform default",
			remove: "Delete",
			tableAria: "Fee configuration",
			takerFee: "Taker Fee (%)",
			takerFeeInput: "Taker Fee",
			takerFeePlaceholder: "Enter the taker fee",
			takerFeeRequired: "Enter the taker fee",
			vipLevel: "VIP Tier",
			volume30d: "30-day Volume (USDT)",
			volumeMinimum: (e) => `At least ${e} USDT`,
			volumePlaceholder: "Enter the volume threshold",
			volumeRequired: "Enter the 30-day volume",
			volumeThreshold: "30-day volume threshold"
		},
		conditionOrders: {
			all: "All",
			buy: "Buy",
			callbackRate: "Callback rate",
			canceled: "Canceled",
			cancelOrder: "Cancel condition order",
			contract: "Contract",
			cross: "Cross",
			endTime: "End time",
			filterSubtitle: "Condition orders",
			filterTitle: "Filters",
			historyTableAria: "Historical condition order data",
			historyTpSlTableAria: "Historical TP/SL order data",
			inactive: "Inactive",
			internal: "Internal",
			isolated: "Isolated",
			keyword: "Keyword",
			keywordPlaceholder: "User UID / external user ID / order ID",
			lastPrice: "Last price",
			leverage: "Leverage",
			limitOrder: "Limit order",
			live: "Live",
			loadFailed: "Failed to load condition orders",
			marginMode: "Margin mode",
			markPrice: "Mark price",
			marketOrder: "Market order",
			marketPrice: "Market",
			matched: "Matched",
			nonReduceOnlyOption: "Not reduce only",
			operation: "Actions",
			orderId: "Order ID",
			orderPrice: "Order price",
			orderQuantity: "Order quantity",
			orderTime: "Order time",
			pendingTrigger: "Pending trigger",
			productCategory: "Product category",
			productCategoryCrypto: "Cryptocurrency",
			reduceOnly: "Reduce only",
			reduceOnlyOption: "Reduce only",
			rejected: "Rejected",
			robot: "Robot",
			sell: "Sell",
			side: "Side",
			startTime: "Start time",
			stopLimit: "Stop limit",
			stopMarket: "Stop market",
			symbolPlaceholder: "Trading pair",
			tableAria: "Condition order data",
			takeProfitLimit: "Take-profit limit",
			takeProfitMarket: "Take-profit market",
			tpSlFilterSubtitle: "TP/SL orders",
			tpSlTableAria: "TP/SL order data",
			trailingStop: "Trailing stop",
			triggerSettings: "Trigger settings",
			triggerStatus: "Trigger status",
			triggered: "Triggered",
			triggering: "Triggering",
			triggerType: "Trigger type",
			userType: "User type",
			userUid: "User UID",
			viewDetails: "View details"
		},
		currentOrders: {
			all: "All",
			buy: "Buy",
			canceled: "Canceled",
			cancelOrder: "Cancel order",
			contract: "Contract",
			cross: "Cross",
			endTime: "End time",
			filled: "Filled",
			filledQuantity: "Filled quantity",
			filterSubtitle: "Current orders",
			filterTitle: "Filters",
			internal: "Internal",
			isolated: "Isolated",
			keyword: "Keyword",
			keywordPlaceholder: "User UID / external user ID / order ID",
			leverage: "Leverage",
			leveragePlaceholder: "Leverage",
			limitMaker: "Limit maker",
			limitOrder: "Limit order",
			live: "Live",
			loadFailed: "Failed to load current orders",
			makerOnly: "Maker only",
			marginMode: "Margin mode",
			marketOrder: "Market order",
			marketPrice: "Market",
			newOrder: "New",
			no: "No",
			nonMakerOnly: "Not maker only",
			nonReduceOnly: "Not reduce only",
			operation: "Actions",
			orderId: "Order ID",
			orderPrice: "Order price",
			orderQuantity: "Order quantity",
			orderStatus: "Order status",
			orderTime: "Order time",
			orderType: "Order type",
			partiallyFilled: "Partially filled",
			partiallyFilledCanceled: "Partially filled and canceled",
			pending: "Pending",
			productCategory: "Product category",
			productCategoryCrypto: "Cryptocurrency",
			reduceOnly: "Reduce only",
			rejected: "Rejected",
			robot: "Robot",
			sell: "Sell",
			side: "Side",
			startTime: "Start time",
			symbolPlaceholder: "Trading pair",
			tableAria: "Current order data",
			userType: "User type",
			userUid: "User UID",
			viewDetails: "View details",
			yes: "Yes"
		},
		historyOrders: {
			all: "All",
			buy: "Buy",
			canceled: "Canceled",
			contract: "Contract",
			cross: "Cross",
			endTime: "End time",
			filled: "Filled",
			filledQuantity: "Filled quantity",
			filterSubtitle: "Order history",
			filterTitle: "Filters",
			internal: "Internal",
			isolated: "Isolated",
			keyword: "Keyword",
			keywordPlaceholder: "User UID / external user ID / order ID",
			leverage: "Leverage",
			leveragePlaceholder: "Leverage",
			limitMaker: "Limit maker",
			limitOrder: "Limit order",
			live: "Live",
			loadFailed: "Failed to load order history",
			makerOnly: "Maker only",
			marginMode: "Margin mode",
			marketOrder: "Market order",
			marketPrice: "Market",
			newOrder: "New",
			no: "No",
			nonMakerOnly: "Not maker only",
			nonReduceOnly: "Not reduce only",
			operation: "Actions",
			orderId: "Order ID",
			orderPrice: "Order price",
			orderQuantity: "Order quantity",
			orderStatus: "Order status",
			orderTime: "Order time",
			orderType: "Order type",
			partiallyFilled: "Partially filled",
			partiallyFilledCanceled: "Partially filled and canceled",
			pending: "Pending",
			productCategory: "Product category",
			productCategoryCrypto: "Cryptocurrency",
			reduceOnly: "Reduce only",
			rejected: "Rejected",
			robot: "Robot",
			sell: "Sell",
			side: "Side",
			startTime: "Start time",
			symbolPlaceholder: "Trading pair",
			tableAria: "Historical order data",
			userType: "User type",
			userUid: "User UID",
			viewDetails: "View details",
			yes: "Yes"
		},
		currentPositions: {
			all: "All",
			closePosition: "Close position",
			contract: "Contract",
			cross: "Cross",
			entryPrice: "Entry price",
			filterSubtitle: "Current positions",
			filterTitle: "Filters",
			internal: "Internal",
			isolated: "Isolated",
			keyword: "Keyword",
			keywordPlaceholder: "User UID / external user ID / position ID",
			leverage: "Leverage",
			leveragePlaceholder: "Leverage",
			liquidationPrice: "Est. liquidation price",
			live: "Live",
			loadFailed: "Failed to load current positions",
			long: "Long",
			marginMode: "Margin mode",
			markPrice: "Mark price",
			openTime: "Open time",
			operation: "Actions",
			positionId: "Position ID",
			positionValue: "Position value (U)",
			productCategory: "Product category",
			productCategoryCrypto: "Cryptocurrency",
			quantity: "Position quantity",
			returnRate: "ROE",
			robot: "Robot",
			short: "Short",
			side: "Position side",
			symbolPlaceholder: "Trading pair",
			tableAria: "Current position data",
			unrealizedPnl: "Unrealized PnL (U)",
			userType: "User type",
			userUid: "User UID",
			viewDetails: "View details"
		},
		historyPositions: {
			all: "All",
			closePrice: "Close price",
			closeTime: "Close time",
			contract: "Contract",
			cross: "Cross",
			entryCost: "Entry cost (U)",
			entryPrice: "Entry price",
			externalUserId: "External User ID",
			filterSubtitle: "Position history",
			filterTitle: "Filters",
			internal: "Internal",
			isolated: "Isolated",
			keyword: "Keyword",
			keywordPlaceholder: "User UID / external user ID / position ID",
			leverage: "Leverage",
			leveragePlaceholder: "Leverage",
			live: "Live",
			loadFailed: "Failed to load position history",
			long: "Buy",
			marginMode: "Margin mode",
			maxQuantity: "Maximum quantity",
			operation: "Actions",
			pnl: "Realized PnL (U)",
			positionId: "Position ID",
			productCategory: "Product category",
			productCategoryCrypto: "Cryptocurrency",
			robot: "Robot",
			short: "Sell",
			side: "Side",
			status: "Position status",
			statusAll: "All statuses",
			statusClosed: "Fully closed",
			statusLiquidated: "Liquidated",
			statusLiquidating: "Liquidating",
			symbolPlaceholder: "Trading pair",
			tableAria: "Position history data",
			timeRange: "Close time",
			tradfi: "Traditional finance",
			triggerLiquidation: "Liquidation",
			triggerManual: "Manual",
			triggerMode: "Trigger mode",
			triggerStopLoss: "Stop loss",
			triggerTakeProfit: "Take profit",
			userType: "User type",
			userUid: "User UID",
			viewDetails: "View details"
		},
		liquidations: {
			all: "All",
			allCategories: "All",
			allSides: "All",
			averageExecutionPrice: "Average execution price",
			buy: "Buy",
			contract: "Contract",
			cross: "Cross",
			crypto: "Cryptocurrency",
			filled: "Filled",
			filterSubtitle: "Liquidation records",
			filterTitle: "Filters",
			internal: "Internal",
			isolated: "Isolated",
			keyword: "Keyword",
			keywordPlaceholder: "User UID / external user ID / position ID",
			leverage: "Leverage",
			liquidationFee: "Liquidation fee (U)",
			liquidationQuantity: "Liquidation quantity",
			liquidationResult: "Liquidation result",
			live: "Live",
			loadFailed: "Failed to load liquidation records",
			long: "Long",
			marginMode: "Position mode",
			occurredAt: "Occurred at",
			operation: "Actions",
			positionId: "Position ID",
			productCategory: "Product category",
			robot: "Robot",
			sell: "Sell",
			short: "Short",
			side: "Side",
			symbolPlaceholder: "Trading pair",
			tableAria: "Liquidation records",
			timeRange: "Time range",
			tradfi: "Traditional finance",
			userType: "User type",
			userUid: "User UID",
			fullLiquidation: "Fully liquidated",
			handlingFee: "Fee (U)",
			noTradeDetails: "No liquidation fills",
			orderId: "Liquidation order ID",
			tradeAmount: "Trade amount (U)",
			tradeDetails: "Liquidation order details",
			tradeDetailsSummary: (e, t) => `${e} liquidation orders · Total ${t}`,
			tradeDialogSubtitle: (e) => `Position ${e} · One row per liquidation order`,
			tradeDialogTitle: "Liquidation fills",
			tradeLoadFailed: "Failed to load liquidation fills",
			tradeLoading: "Loading liquidation fills…",
			tradePrice: "Average fill price",
			tradeQuantity: "Filled quantity",
			tradeRole: "Trade role",
			tradeSide: "Side",
			tradeStatus: "Fill status",
			tradeTime: "Last fill time",
			triggerPrice: "Liquidation trigger price",
			viewDetail: "View details",
			viewDetailFor: (e) => `View liquidation details for position ${e}`,
			viewOrderTradesFor: (e) => `View fills for liquidation order ${e}`,
			viewPosition: "View position history",
			viewPositionFor: (e) => `View position history for ${e}`,
			viewTrades: "View fills",
			viewTradesFor: (e) => `View liquidation fills for position ${e}`
		},
		tradeFills: {
			all: "All",
			allMarginModes: "All",
			allRoles: "All roles",
			allSides: "All sides",
			buy: "Buy",
			contract: "Contract",
			cross: "Cross",
			externalUserId: "External user ID",
			filterSubtitle: "Trade fills",
			filterTitle: "Filters",
			handlingFee: "Fee (U)",
			internal: "Internal",
			isolated: "Isolated",
			keyword: "Keyword",
			keywordPlaceholder: "User UID / external user ID / order ID / position ID",
			live: "Live",
			loadFailed: "Failed to load trade fills",
			maker: "Maker",
			marginMode: "Margin mode",
			operation: "Actions",
			orderId: "Order ID",
			positionId: "Position ID",
			price: "Average price",
			productCategory: "Product category",
			quantity: "Quantity",
			realizedPnl: "Realized PnL (U)",
			robot: "Robot",
			sell: "Sell",
			side: "Side",
			symbolPlaceholder: "Trading pair",
			tableAria: "Trade fill history",
			taker: "Taker",
			timeRange: "Start time / end time",
			tradeRole: "Trade role",
			tradeTime: "Trade time",
			tradeValue: "Trade value (U)",
			userType: "User type",
			userUid: "User UID",
			viewDetail: "View details",
			viewDetailFor: (e) => `View details for fill ${e}`
		},
		onlineUsers: {
			all: "All",
			allRecommendations: "All referrers",
			days: (e) => `${e}d`,
			daysHours: (e, t) => `${e}d ${t}h`,
			externalUserId: "External User ID",
			filterSubtitle: "Online Users",
			filterTitle: "Filter",
			hours: (e) => `${e}h`,
			hoursMinutes: (e, t) => `${e}h ${t}m`,
			internal: "Internal",
			keyword: "Keyword",
			keywordPlaceholder: "User UID / External ID / Username",
			lastActiveTime: "Last Active",
			lessThanMinute: "<1 min",
			live: "Live",
			loadFailed: "Failed to load online users",
			loginIp: "Login IP",
			loginTime: "Login Time",
			minutes: (e) => `${e} min`,
			onlineDuration: "Online Duration",
			recommendation: "Referrer",
			registerTime: "Registered At",
			robot: "Robot",
			tableAria: "Online user data",
			userType: "User Type",
			userUid: "User UID",
			username: "Username",
			vipLevel: "VIP Level"
		},
		userAssets: {
			actions: "Actions",
			all: "All",
			availableBalance: "Available(U)",
			deduct: "Deduct",
			deposit: "Deposit",
			externalUserId: "External User ID",
			filterSubtitle: "User Assets",
			filterTitle: "Filter",
			internal: "Internal",
			keyword: "Keyword",
			keywordPlaceholder: "User UID / External ID / Username",
			live: "Live",
			loadFailed: "Failed to load user assets",
			margin: "Total Margin(U)",
			positionAmount: "Position(U)",
			positionPnl: "Unrealized PnL(U)",
			recommendation: "Referrer",
			robot: "Robot",
			tableAria: "User asset data",
			userType: "User Type",
			userId: "ID",
			userUid: "User UID",
			username: "Username",
			walletBalance: "Wallet Balance(U)"
		},
		users: {
			actions: "Actions",
			all: "All",
			cancelAllOrders: "Cancel all orders",
			closeAllPositions: "Close all positions",
			externalUserId: "External User ID",
			filterSubtitle: "User List",
			filterTitle: "Filter",
			internal: "Internal",
			keyword: "Keyword",
			keywordPlaceholder: "User UID / External ID / Username",
			lastLoginTime: "Last Login Time",
			live: "Live",
			loadFailed: "Failed to load users",
			loginIp: "Login IP",
			registerTime: "Registered At",
			recommendation: "Referrer",
			robot: "Robot",
			tableAria: "User list data",
			userType: "User Type",
			userUid: "User UID",
			username: "Username",
			vipLevel: "VIP Level"
		},
		userDetail: {
			accountBalance: "Balance(U)",
			basicInfo: "User Information",
			contract: "User Contract",
			currentList: (e) => `Current list: ${e}`,
			currentPage: "Current Page",
			currentSession: "Current Session",
			days: (e) => `${e}d`,
			daysHours: (e, t) => `${e}d ${t}h`,
			externalUserId: "External User ID",
			fee30d: "30D Fees(U)",
			goToPage: "View Page",
			hours: (e) => `${e}h`,
			hoursMinutes: (e, t) => `${e}h ${t}m`,
			internal: "Internal",
			lastActiveTime: "Last Active",
			lastContractTime: "Last Contract Time",
			lastLoginIpRegion: "Last Login IP / Location",
			lastLoginTime: "Last Login Time",
			lessThanMinute: "<1 min",
			live: "Live",
			loadFailed: "Failed to load user details. Please try again.",
			loadFailedTitle: "Failed to load user details",
			loading: "Loading user details",
			loginInfo: "Login Information",
			loginIpRegion: "Login IP / Location",
			loginSummary: "User login information",
			loginTime: "Login Time",
			minutes: (e) => `${e} min`,
			offline: "Offline",
			offlineSession: "User is offline; no online duration",
			online: "Online",
			onlineDuration: "Online Duration",
			orderCount: "Orders",
			pnl30d: "30D PnL(U)",
			prediction: "User Prediction",
			predictionLastAt: "Last Prediction Time",
			predictionLoseOrders: "Losing Orders",
			predictionNetProfit30d: "30D User Net PnL(U)",
			predictionOrders30d: "30D Orders",
			predictionPendingAmount: "Pending Amount(U)",
			predictionPendingOrders: "Pending Orders",
			predictionRefundOrders: "Refunded/Voided Orders",
			predictionReturn30d: "30D Return(U)",
			predictionStake30d: "30D Stake(U)",
			predictionWinOrders: "Winning Orders",
			positionAmount: "Position(U)",
			positionCount: "Positions",
			registerTime: "Registered At",
			retry: "Retry",
			robot: "Robot",
			summary: "Summary",
			title: "User Details",
			unrealizedPnl: "Unrealized PnL(U)",
			updatedAt: (e) => `Updated: ${e}`,
			userUid: "User UID",
			username: "Username"
		},
		progress: { label: "Progress" },
		queryBar: {
			all: (e) => `${e}: All`,
			ariaLabel: "Query conditions",
			return: (e) => e.toLowerCase().startsWith("back") ? e : `Back to ${e}`,
			returnTitle: (e) => `${e}; restore the previous filters, page, and scroll position`
		},
		select: {
			clear: "Clear selection",
			filter: "Filter options",
			loadFailed: "Failed to load options",
			loading: "Loading…",
			noOptions: "No options available",
			placeholder: "Select"
		},
		sidebar: {
			ariaLabel: "Sidebar navigation",
			mobileTitle: "Navigation menu",
			submenu: (e) => `${e} submenu`
		},
		table: {
			collapseRow: (e) => `Collapse ${e}`,
			defaultSort: (e) => `Restore default order for ${e}`,
			expand: "Expand",
			expandRow: (e) => `Expand ${e}`,
			loading: "Loading…",
			selectAll: "Select all rows",
			selectRow: (e) => `Select ${e}`,
			sortAscending: (e) => `Sort ${e} ascending`,
			sortDescending: (e) => `Sort ${e} descending`
		},
		tag: { close: "Close tag" },
		typography: {
			collapse: "Collapse",
			copy: "Copy",
			copied: "Copied",
			expand: "Expand"
		},
		upload: {
			acceptedTypes: (e) => `Accepted: ${e}`,
			chooseFile: "Choose file",
			chooseFiles: "Choose files to upload",
			customRequest: "Files are handled by the custom request",
			dragOrChoose: "Drop files here or click to choose",
			fileTooLarge: (e) => `File exceeds the size limit: ${e}`,
			files: "Uploaded files",
			invalidType: (e) => `Unsupported file type: ${e}`,
			preflightFailed: (e) => `Pre-upload validation failed: ${e}`,
			preflightRejected: (e) => `File rejected by pre-upload validation: ${e}`,
			remove: (e) => `Remove ${e}`,
			retry: (e) => `Retry ${e}`,
			retryText: "Retry",
			uploadFailed: (e) => `Upload failed: ${e}`
		}
	}
}, j = {
	name: "zh-CN",
	messages: {
		assetBalanceReport: {
			day: "日报",
			month: "月报",
			period: "统计周期",
			dateRange: "统计日期范围",
			sourceName: "来源名称",
			sourceType: "来源类型",
			sourceSearchPlaceholder: "来源名称 / ID",
			merchant: "商户",
			tenant: "白标",
			platform: "平台",
			statDate: "统计日期",
			currency: "币种",
			allCurrencies: "全部币种",
			accountType: "账户类型",
			fundingAccount: "资金账户",
			contractAccount: "合约账户",
			fundedUsers: "有资用户",
			opening_total: "期初总额",
			closing_total: "期末总额",
			period_net_change: "期间净变动",
			closing_available: "可用",
			closing_occupied: "占用",
			status: "统计状态",
			processing: "统计中",
			completed: "已完成",
			partial: "数据不完整",
			utcHelp: "按 UTC 自然日取余额快照。月报取月初期初和月末期末，不累加每日余额。当前日或当前月显示统计中，其余显示已完成。",
			tableAria: "资产余额报表",
			loadFailed: "资产余额报表加载失败"
		},
		platformTradeSummaryReport: {
			day: "日报",
			month: "月报",
			period: "统计周期",
			dateRange: "统计日期范围",
			sourceName: "来源名称",
			sourceType: "来源类型",
			sourceSearchPlaceholder: "来源名称 / ID",
			merchant: "商户",
			tenant: "白标",
			platform: "平台",
			statDate: "统计日期",
			total_trading_user_count: "去重交易用户",
			trading_user_count: "合约交易用户",
			contract_trade_count: "合约成交笔数",
			contract_trade_amount: "合约成交金额(U)",
			prediction_trading_user_count: "预测交易用户",
			prediction_valid_order_count: "预测有效订单",
			prediction_valid_stake_amount: "预测有效下注金额(U)",
			status: "统计状态",
			processing: "统计中",
			completed: "已完成",
			partial: "数据不完整",
			tableAria: "平台交易汇总",
			loadFailed: "平台交易汇总加载失败"
		},
		platformPnlReport: {
			day: "日报",
			month: "月报",
			period: "统计周期",
			dateRange: "统计日期范围",
			sourceName: "来源名称",
			sourceType: "来源类型",
			sourceSearchPlaceholder: "来源名称 / ID",
			merchant: "商户",
			tenant: "白标",
			platform: "平台",
			statDate: "统计日期",
			contract_trade_pnl: "合约交易盈亏(U)",
			contract_trading_fee_income: "合约交易手续费收入(U)",
			contract_liquidation_fee_income: "强平手续费收入(U)",
			platform_funding_fee_net: "平台资金费净额(U)",
			contract_total_pnl: "合约总盈亏(U)",
			prediction_business_pnl: "预测业务盈亏(U)",
			total_pnl: "总盈亏(U)",
			status: "统计状态",
			processing: "统计中",
			completed: "已完成",
			partial: "数据不完整",
			tableAria: "平台盈亏汇总",
			utcHelp: "按 UTC 自然日 / 月统计。当前日或当前月显示统计中，其余显示已完成。平台、白标、商户为包含关系，不能相加。",
			loadFailed: "平台盈亏报表加载失败"
		},
		futuresFeeReport: {
			day: "日报",
			month: "月报",
			period: "统计周期",
			symbol: "合约币种",
			allSymbols: "全部合约",
			dateRange: "统计日期范围",
			sourceId: "来源",
			sourceName: "来源名称",
			sourceType: "来源类型",
			sourceSearchPlaceholder: "来源名称 / ID",
			merchant: "商户",
			tenant: "白标",
			platform: "平台",
			statDate: "统计日期",
			fee_user_count: "扣费用户",
			fee_count: "扣费笔数",
			maker_trade_amount: "Maker成交金额(U)",
			taker_trade_amount: "Taker成交金额(U)",
			maker_handling_fee: "Maker手续费(U)",
			taker_handling_fee: "Taker手续费(U)",
			total_handling_fee: "总手续费(U)",
			status: "统计状态",
			processing: "统计中",
			completed: "已完成",
			partial: "数据不完整",
			tableAria: "手续费报表",
			utcHelp: "模拟用户、USDT 结算，按 UTC 自然日 / 月统计。总手续费为 Maker 与 Taker 手续费之和，不是返佣金额。",
			usersHelp: "有非零手续费记录的去重用户数；月报跨日去重。白标与商户汇总存在包含关系，不能相加。",
			loadFailed: "手续费报表加载失败"
		},
		futuresRiskReport: {
			day: "日报",
			month: "月报",
			period: "统计周期",
			symbol: "合约",
			allSymbols: "全部合约",
			dateRange: "统计日期范围",
			sourceId: "来源",
			sourceName: "来源名称",
			sourceType: "来源类型",
			sourceSearchPlaceholder: "来源名称 / ID",
			merchant: "商户",
			tenant: "白标",
			platform: "平台",
			statDate: "统计日期",
			liquidation_user_count: "强平用户",
			liquidation_count: "强平次数",
			liquidation_position_amount: "强平仓位金额(U)",
			liquidation_trade_amount: "强平成交金额(U)",
			liquidation_realized_pnl: "用户强平盈亏(U)",
			liquidation_fee: "强平费用(U)",
			bankruptcy_count: "穿仓次数",
			bankruptcy_loss: "穿仓损失(U)",
			uncollected_liquidation_fee: "未收强平费(U)",
			uncollected_trading_fee: "未收手续费(U)",
			status: "统计状态",
			processing: "统计中",
			completed: "已完成",
			partial: "数据不完整",
			tableAria: "强平报表",
			utcHelp: "模拟用户、USDT 结算，按 UTC 自然日 / 月统计。",
			usersHelp: "强平用户按周期去重，月报跨日去重；白标与商户汇总存在包含关系，不能相加。",
			loadFailed: "强平报表加载失败"
		},
		futuresUserNetPnlReport: {
			day: "日报",
			month: "月报",
			period: "统计周期",
			dateRange: "统计日期范围",
			sourceName: "来源名称",
			sourceType: "来源类型",
			sourceSearchPlaceholder: "来源名称 / ID",
			merchant: "商户",
			tenant: "白标",
			platform: "平台",
			statDate: "统计日期",
			settled_user_count: "结算用户",
			profitable_user_count: "盈利用户",
			losing_user_count: "亏损用户",
			breakeven_user_count: "持平用户",
			close_order_count: "平仓笔数",
			close_amount: "平仓金额(U)",
			realized_pnl: "已实现盈亏(U)",
			trading_fee: "交易手续费(U)",
			funding_fee: "资金费净额(U)",
			liquidation_fee: "强平费用(U)",
			true_net_pnl: "真实净盈亏(U)",
			status: "统计状态",
			processing: "统计中",
			completed: "已完成",
			partial: "数据不完整",
			tableAria: "用户净盈亏报表",
			utcHelp: "按 UTC 自然日 / 月统计，切换展示时区不会改变统计边界。",
			usersHelp: "日报为去重用户数；月报为每日人数之和（人次）。平台、白标、商户为包含关系，不应相加。",
			loadFailed: "用户净盈亏报表加载失败"
		},
		futuresPositionReport: {
			day: "日报",
			month: "月报",
			period: "统计周期",
			symbol: "合约",
			allSymbols: "全部合约",
			dateRange: "统计日期范围",
			sourceId: "来源",
			sourceName: "来源名称",
			sourceType: "来源类型",
			sourceSearchPlaceholder: "来源名称 / ID",
			merchant: "商户",
			tenant: "白标",
			platform: "平台",
			statDate: "统计日期",
			position_user_count: "持仓用户",
			long_position_user_count: "多仓用户",
			short_position_user_count: "空仓用户",
			long_position_amount: "多仓金额(U)",
			short_position_amount: "空仓金额(U)",
			closing_position_amount: "持仓名义金额(U)",
			occupied_margin: "占用保证金(U)",
			unrealized_pnl: "未实现盈亏(U)",
			average_leverage: "平均杠杆",
			status: "统计状态",
			processing: "统计中",
			completed: "已完成",
			partial: "数据不完整",
			tableAria: "持仓报表",
			utcHelp: "按 UTC 自然日的持仓快照统计；日报为当日最新快照或次日零点快照，月报取当月最后一份有效快照。",
			usersHelp: "持仓用户按快照去重；商户与白标统计存在包含关系，不应混合相加。",
			loadFailed: "持仓报表加载失败"
		},
		futuresPnlReport: {
			day: "日报",
			month: "月报",
			period: "统计周期",
			symbol: "合约币种",
			allSymbols: "全部合约",
			dateRange: "统计日期范围",
			sourceId: "来源",
			sourceName: "来源名称",
			sourceType: "来源类型",
			sourceSearchPlaceholder: "来源名称 / ID",
			merchant: "商户",
			tenant: "白标",
			platform: "平台",
			statDate: "统计日期",
			trading_user_count: "成交用户",
			profitable_user_count: "盈利用户",
			losing_user_count: "亏损用户",
			trade_amount: "成交金额(U)",
			profit_amount: "盈利金额(U)",
			loss_amount: "亏损金额(U)",
			net_pnl: "用户净盈亏(U)",
			status: "统计状态",
			processing: "统计中",
			completed: "已完成",
			tableAria: "合约盈亏报表",
			loadFailed: "合约盈亏报表加载失败"
		},
		futuresFundingFeeReport: {
			day: "日报",
			month: "月报",
			period: "统计周期",
			symbol: "合约",
			allSymbols: "全部合约",
			dateRange: "统计日期范围",
			sourceId: "来源",
			sourceName: "来源名称",
			sourceType: "来源类型",
			sourceSearchPlaceholder: "来源名称 / ID",
			merchant: "商户",
			tenant: "白标",
			platform: "平台",
			statDate: "统计日期",
			funding_settlement_user_count: "结算用户",
			funding_settlement_position_amount: "结算持仓金额(U)",
			funding_settlement_count: "结算次数",
			funding_fee_income: "资金费收入(U)",
			funding_fee_expense: "资金费支出(U)",
			funding_fee_net_income: "资金费净收益(U)",
			funding_fee_net_income_rate: "资金费净收益率",
			status: "统计状态",
			processing: "统计中",
			completed: "已完成",
			partial: "数据不完整",
			tableAria: "资金费报表",
			utcHelp: "按 UTC 自然日 / 月统计，切换展示时区不会改变统计边界。",
			usersHelp: "结算用户按统计周期去重；月报跨日去重。商户与白标统计存在包含关系，不应混合相加。",
			loadFailed: "资金费报表加载失败"
		},
		futuresTradeReport: {
			day: "日报",
			month: "月报",
			period: "统计周期",
			symbol: "合约",
			allSymbols: "全部合约",
			dateRange: "统计日期范围",
			sourceId: "来源",
			sourceName: "来源名称",
			sourceType: "来源类型",
			allSources: "商户 / 白标",
			merchant: "商户",
			tenant: "白标",
			platform: "平台",
			sourceSearchPlaceholder: "来源名称 / ID",
			statDate: "统计日期",
			trading_user_count: "成交用户",
			order_count: "委托笔数",
			order_amount: "委托金额(U)",
			filled_order_count: "成交订单数",
			fill_count: "成交笔数",
			trade_amount: "成交金额(U)",
			cancel_order_count: "撤单笔数",
			cancel_amount: "撤单金额(U)",
			amount_fill_rate: "金额成交率",
			status: "统计状态",
			processing: "统计中",
			completed: "已完成",
			partial: "数据不完整",
			tableAria: "合约交易报表",
			utcHelp: "按 UTC 自然日 / 月统计，切换展示时区不会改变统计边界。",
			usersHelp: "当前统计周期内有成交的去重用户数；月报跨日去重。商户与白标统计存在包含关系，不应混合相加。",
			loadFailed: "合约交易报表加载失败"
		},
		userDailyReport: {
			day: "日报",
			month: "月报",
			period: "统计周期",
			dateRange: "统计日期范围",
			statDate: "统计日期",
			sourceId: "来源",
			sourceName: "来源名称",
			sourceType: "来源类型",
			sourceSearchPlaceholder: "来源名称 / ID",
			merchant: "商户",
			tenant: "白标",
			platform: "平台",
			initial_user_count: "期初用户",
			new_user_count: "新增用户",
			transfer_in_user_count: "划入用户",
			transfer_in_conversion_rate: "划入转化率",
			transfer_in_amount: "划入金额(U)",
			transfer_out_user_count: "划出用户",
			transfer_out_amount: "划出金额(U)",
			active_user_count: "活跃用户",
			active_rate: "活跃率",
			total_trading_user_count: "总交易用户",
			trading_user_count: "合约交易用户",
			prediction_trading_user_count: "预测交易用户",
			status: "统计状态",
			processing: "统计中",
			completed: "已完成",
			tableAria: "用户报表",
			utcHelp: "按 UTC 自然日 / 月统计，切换展示时区不会改变统计边界。",
			scopeHelp: "平台和白标是现有代理商用户日报的汇总，不包含未绑定代理商的直客；商户与白标统计存在包含关系，不应混合相加。",
			loadFailed: "用户报表加载失败"
		},
		predictionUserPnlReport: {
			playType: "玩法",
			allPlays: "全部玩法",
			grid: "网格",
			highLow: "高低",
			upDown: "涨跌",
			symbol: "合约",
			allSymbols: "全部合约",
			dateRange: "统计日期范围",
			sourceId: "来源",
			sourceName: "来源名称",
			sourceType: "来源类型",
			sourceSearchPlaceholder: "来源名称 / ID",
			merchant: "商户",
			tenant: "白标",
			platform: "平台",
			statDate: "统计日期",
			trading_user_count: "交易用户",
			profitable_user_count: "盈利用户",
			losing_user_count: "亏损用户",
			breakeven_user_count: "持平用户",
			order_count: "订单数",
			win_order_count: "赢单数",
			lose_order_count: "输单数",
			refund_order_count: "退款单数",
			stake_amount: "投注金额(U)",
			return_amount: "用户返还(U)",
			user_net_pnl: "用户净盈亏(U)",
			platform_pnl: "平台盈亏(U)",
			payout_rate: "返还率",
			status: "统计状态",
			processing: "统计中",
			completed: "已完成",
			partial: "数据不完整",
			tableAria: "预测用户盈亏日报",
			utcHelp: "按 UTC 自然日统计；交易用户按每个来源、日期、玩法和合约去重。",
			loadFailed: "预测用户盈亏日报加载失败"
		},
		alert: { close: "关闭提醒" },
		appHeader: {
			account: "账号",
			accountMenu: "账号菜单",
			accountMenuFor: (e) => `账号菜单：${e}`,
			applicationNavigation: "应用导航",
			ariaLabel: "应用顶栏",
			closeNavigation: "关闭导航菜单",
			collapseMenu: "收起菜单",
			expandMenu: "展开菜单",
			identityMenu: (e) => `身份菜单：${e}`,
			keyMetrics: "关键指标",
			openNavigation: "打开导航菜单",
			switchToDark: "切换深色主题",
			switchToLight: "切换浅色主题"
		},
		autocomplete: {
			loadFailed: "建议加载失败",
			loading: "加载中",
			noMatches: "没有匹配结果",
			querying: "正在查询…"
		},
		badge: {
			notifications: (e) => `${e} 条通知`,
			status: "状态提示"
		},
		richTextEditor: {
			label: "富文本编辑器",
			toolbar: "编辑工具栏",
			placeholder: "请输入内容…",
			blockType: "段落格式",
			paragraph: "正文",
			heading: (e) => `标题 ${e}`,
			undo: "撤销",
			redo: "重做",
			bold: "加粗",
			italic: "斜体",
			underline: "下划线",
			strike: "删除线",
			code: "行内代码",
			bulletList: "无序列表",
			orderedList: "有序列表",
			blockquote: "引用",
			codeBlock: "代码块",
			alignLeft: "左对齐",
			alignCenter: "居中对齐",
			alignRight: "右对齐",
			link: "链接",
			unlink: "移除链接",
			image: "插入图片",
			imageAlt: "图片替代文本",
			table: "插入表格",
			horizontalRule: "分割线",
			clearFormatting: "清除格式",
			html: "HTML 源码",
			color: "文字颜色",
			url: "地址",
			invalidUrl: "请输入有效的 http、https、mailto、tel 或站内地址",
			invalidImageUrl: "请输入有效的 http、https 或站内图片地址",
			tableTools: "表格操作",
			addRow: "下方插入行",
			deleteRow: "删除当前行",
			addColumn: "右侧插入列",
			deleteColumn: "删除当前列",
			deleteTable: "删除表格",
			characters: (e) => `${e} 字`
		},
		common: {
			cancel: "取消",
			clear: "清空",
			close: "关闭",
			confirm: "确认",
			copy: "复制",
			copied: "已复制",
			collapse: "收起",
			expand: "展开",
			loading: "加载中…",
			noData: "暂无数据",
			query: "查询",
			reset: "重置",
			retry: "重试"
		},
		datePicker: {
			chooseDate: "选择日期",
			chooseDateRange: "选择日期范围",
			monthTitle: (e, t, n) => n ? `${e}年${t}月` : `${e} 年 ${t} 月`,
			nextMonth: "下一月",
			nextYear: "下一年",
			panel: "日期选择面板",
			previousMonth: "上一月",
			previousYear: "上一年",
			weekdaysMondayFirst: [
				"一",
				"二",
				"三",
				"四",
				"五",
				"六",
				"日"
			],
			weekdaysSundayFirst: [
				"日",
				"一",
				"二",
				"三",
				"四",
				"五",
				"六"
			]
		},
		dateRangePicker: {
			chooseEndDate: "请选择结束日期",
			chooseRange: "选择时间范围",
			clear: "清空",
			confirm: "确定",
			incompleteRange: "请选择开始和结束日期",
			last30Days: "近30日",
			last7Days: "近7日",
			lastMonth: "上月",
			range: (e, t) => `${e} 至 ${t}`,
			shortcuts: "快捷日期范围",
			thisMonth: "本月",
			today: "今日",
			yesterday: "昨日"
		},
		deleteConfirm: {
			target: "操作对象：",
			cancel: "取消",
			confirm: "确认删除"
		},
		dialog: {
			close: "关闭对话框",
			label: "对话框"
		},
		dropdown: { moreActions: "更多操作" },
		filterDrawer: {
			appliedFilters: "已应用筛选",
			activeCount: (e) => `已启用 ${e} 项`,
			activeFilterCount: (e) => `已启用 ${e} 项筛选`,
			conditions: (e) => `${e}条件`,
			fieldCount: (e, t) => `${t ? `${t} · ` : ""}${e} 个筛选项`,
			filterMatrix: "筛选条件",
			moreFilters: "更多筛选",
			moreFiltersWithContext: (e) => `更多筛选${e}`,
			moreFiltersWithCount: (e) => `更多筛选（已启用 ${e} 项）`,
			title: "筛选",
			triggerWithCount: (e, t) => `${e}，已启用 ${t} 项`
		},
		form: {
			field: "该字段",
			invalid: "校验未通过",
			invalidFormat: "格式不正确",
			max: (e) => `不能大于 ${e}`,
			min: (e) => `不能小于 ${e}`,
			required: (e) => `${e}不能为空`,
			wrongLength: (e) => `长度必须为 ${e}`
		},
		image: {
			closePreview: "关闭图片预览",
			image: "图片",
			loadFailed: "图片加载失败",
			loadFailedFor: (e) => `${e}加载失败`,
			next: "下一张图片",
			preview: "图片预览",
			previewActionFor: (e) => `预览${e}`,
			previewFor: (e) => `${e}预览`,
			previous: "上一张图片"
		},
		ipLocation: {
			privateAddress: "本地/内网地址",
			unavailable: "地区待解析"
		},
		input: {
			clear: "清空输入",
			decrease: "减少数值",
			hidePassword: "隐藏密码",
			increase: "增加数值",
			showPassword: "显示密码"
		},
		message: {
			close: "关闭消息",
			notifications: "消息通知"
		},
		messageBox: {
			input: "输入内容",
			invalidInput: "输入内容无效",
			placeholder: "请输入",
			title: "提示"
		},
		pageHeader: {
			back: "返回",
			breadcrumb: "面包屑"
		},
		pagination: {
			currentPage: (e) => `第 ${e} 页`,
			jump: "跳至",
			jumpInput: "跳转页码",
			navigation: "分页导航",
			next: "下一页",
			page: "页",
			pageSize: "每页条数",
			pageSizeOption: (e) => `${e} 条/页`,
			previous: "上一页",
			total: (e) => `共 ${e} 条`
		},
		proTable: {
			autoRefresh: (e) => `${e}s 自动刷新`,
			autoRefreshDisabled: "自动刷新关闭",
			autoRefreshInterval: "自动刷新间隔",
			columns: "显示字段",
			columnsMatrix: "COLUMN MATRIX",
			cachedData: "当前显示上一次成功加载的数据。",
			cachedDataAt: (e) => `当前显示 ${e} 的数据。`,
			clearFilters: "清除筛选",
			emptyDescription: "当前没有可展示的数据。",
			emptyTitle: "暂无记录",
			errorDescription: "暂时无法获取数据，请稍后重试。",
			errorTitle: "数据加载失败",
			filterEmptyDescription: "试试调整筛选条件，或重置后重新查询。",
			filterEmptyTitle: "未找到匹配结果",
			loadFailedWithCachedData: (e) => `刷新失败，当前仍展示上一次成功数据：${e}`,
			loadingDescription: "正在准备当前查询的数据，请稍候。",
			loadingTitle: "正在加载数据",
			refresh: "刷新",
			refreshData: "刷新数据",
			refreshFailed: "刷新失败",
			refreshWithTime: (e) => `刷新 · 上次更新 ${e}`,
			requiredColumn: "必选",
			reload: "重新加载",
			resetColumns: "恢复默认",
			showAllColumns: "全部显示",
			showColumn: (e) => `显示${e}列`,
			tableLabel: "高级数据表格"
		},
		proTablePagination: {
			emptySummary: (e) => `第 ${e} 页，暂无记录`,
			summary: (e, t, n) => `显示 ${e}-${t} 条，第 ${n} 页`
		},
		fundingOverview: {
			user: "用户",
			userUid: "用户 UID",
			username: "用户名",
			keywordPlaceholder: "用户 UID/用户名",
			fundingBalance: "资金余额",
			contractEquity: "合约权益",
			contractOccupied: "合约占用",
			totalAssets: "总资产",
			lastChangedTime: "最后账变时间",
			lastChangedTimeAll: "最后账变时间：全部",
			loadFailed: "资金总览数据加载失败",
			tableAria: "用户资产总览"
		},
		fundingAccounts: {
			accountBalance: "账户余额",
			agent: "代理商",
			allAgents: "全部代理商",
			currency: "币种",
			keywordPlaceholder: "用户 UID/用户名",
			lastChangedTime: "最后账变时间",
			lastChangedTimeAll: "最后账变时间：全部",
			loadFailed: "资金账户数据加载失败",
			tableAria: "资金账户数据",
			user: "用户",
			userUid: "用户 UID",
			username: "用户名"
		},
		fundingChangeLogs: {
			agentTransferIn: "合作商转入",
			agentTransferOut: "合作商转出",
			agent: "代理商",
			allAgents: "全部代理商",
			allGames: "全部游戏",
			allTypes: "全部类型",
			balanceAfter: "账变后账户余额",
			balanceBefore: "账变前账户余额",
			balanceChange: "账户余额变动",
			businessId: "关联业务单号",
			frozenAmount: "冻结金额",
			game: "游戏",
			gameGrid: "网格预测",
			gameHighLow: "自选预测",
			gamePrediction: "涨跌预测",
			gameUpDown: "涨跌预测",
			keywordPlaceholder: "用户 UID/外部用户 ID/用户名/流水 ID",
			ledgerId: "流水 ID",
			loadFailed: "资金账变数据加载失败",
			tableAria: "资金账变数据",
			time: "时间",
			timeAll: "时间范围：全部",
			type: "类型",
			typeDeposit: "用户划入",
			typePayout: "预测中奖结算",
			typeRefund: "预测退款",
			typeStake: "预测下单扣款",
			transferHoldCreated: "划转冻结",
			transferHoldReleased: "划转失败解冻",
			transferIn: "划转转入",
			transferOut: "划转转出",
			user: "用户",
			userUid: "用户 UID",
			username: "用户名"
		},
		userPredictions: {
			agent: "代理商",
			allAgents: "全部代理商",
			allPlays: "全部玩法",
			externalUserId: "外部用户 ID",
			grid: "网格预测",
			highLow: "自选预测",
			lastPredictionTime: "最后预测时间",
			lastPredictionTimeAll: "最后预测时间：全部",
			loadFailed: "用户预测数据加载失败",
			loseOrders: "未中奖订单",
			netProfit30d: "30日用户净盈亏(U)",
			orders30d: "30日订单",
			pendingAmount: "待结算金额(U)",
			pendingOrders: "待结算订单",
			playType: "玩法",
			refundOrders: "退款/作废订单",
			return30d: "30日返还(U)",
			stake30d: "30日下注(U)",
			tableAria: "用户预测统计",
			upDown: "涨跌预测",
			user: "用户",
			userKeywordPlaceholder: "用户 UID/外部用户 ID",
			userUid: "用户 UID",
			username: "用户名",
			usernamePlaceholder: "用户名",
			winOrders: "中奖订单"
		},
		userContracts: {
			tableAria: "用户合约数据",
			filterTitle: "筛选",
			filterSubtitle: "用户合约",
			userUid: "用户 UID",
			username: "用户名",
			externalUserId: "外部用户 ID",
			positionStatus: "持仓状态",
			positionStatusAll: "持仓状态:全部",
			hasPosition: "有",
			noPosition: "无",
			identityKeyword: "用户 UID/外部用户 ID",
			lastContractTime: "最后成交时间",
			lastContractTimeAll: "最后成交时间：全部",
			walletBalance: "账户余额(U)",
			availableBalance: "可用余额(U)",
			positionAmount: "持仓量(U)",
			positionCount: "仓位数量",
			orderAmount: "委托量(U)",
			orderCount: "委托数",
			unrealizedPnl: "未实现盈亏(U)",
			pnl30d: "30日累计盈亏(U)",
			fee30d: "30日手续费(U)",
			loadFailed: "获取用户合约失败"
		},
		userMappings: {
			agent: "代理商",
			allAgents: "全部代理商",
			user: "用户",
			keywordPlaceholder: "外部用户 ID/用户 UID",
			mappingStatus: "映射状态",
			allStatuses: "映射状态：全部",
			normal: "正常",
			processing: "处理中",
			abnormal: "异常",
			exceptionType: "异常类型",
			allExceptions: "异常类型：全部",
			duplicateMapping: "重复映射",
			userNotFound: "用户不存在",
			signatureFailed: "签名失败",
			syncFailed: "同步失败",
			recentSyncTime: "最近同步时间",
			dateRange: "选择日期范围",
			mappingId: "映射 ID",
			username: "用户名",
			externalUserId: "外部用户 ID",
			userUid: "用户 UID",
			tableAria: "用户映射",
			loadFailed: "获取用户映射失败"
		},
		accountChangeLogs: {
			adminAdjust: "后台划转",
			adjustIsolatedMargin: "调整逐仓保证金",
			agentTransfer: "下放划转",
			agentTransferAllOut: "回拢划转",
			all: "全部",
			allTypes: "全部类型",
			amount: "账户余额变动(U)",
			balanceAfter: "账变后账户余额(U)",
			balanceBefore: "账变前账户余额(U)",
			changeType: "类型",
			deposit: "充值",
			endTime: "结束时间",
			expense: "支出",
			externalUserId: "外部用户 ID",
			filterSubtitle: "资金流水",
			filterTitle: "筛选",
			flowId: "流水 ID",
			fundingTransferIn: "资金转合约",
			fundingTransferOut: "合约转资金",
			fundingFeeExpense: "资金费支出",
			fundingFeeIncome: "资金费收入",
			fundingFeeSettle: "资金费结算",
			handlingFee: "手续费",
			income: "收入",
			incomeDirection: "收支方向",
			internal: "内盘",
			keyword: "用户 UID",
			keywordPlaceholder: "请输入用户 UID",
			liquidationFee: "强平手续费",
			live: "实盘",
			loadFailed: "获取资金流水失败",
			operation: "操作",
			pnlFilterSubtitle: "盈亏流水",
			pnlTableAria: "盈亏流水数据",
			productCategory: "产品分类",
			productCategoryCrypto: "加密货币",
			realizedPnl: "已实现盈亏",
			referenceId: "关联业务单号",
			robot: "机器人",
			startTime: "开始时间",
			symbol: "合约",
			symbolPlaceholder: "交易对",
			tableAria: "资金流水数据",
			time: "时间",
			tradingFee: "交易手续费",
			userType: "用户类型",
			userUid: "用户 UID",
			username: "用户名",
			viewDetail: "查看详情",
			withdraw: "提现"
		},
		marginChangeLogs: {
			all: "全部",
			allTypes: "全部类型",
			balanceAfter: "账变后(U)",
			balanceBefore: "账变前(U)",
			balanceChange: "保证金余额变动(U)",
			completed: "已完成",
			currency: "币种",
			endTime: "结束时间",
			filterSubtitle: "保证金账变记录",
			filterTitle: "筛选",
			internal: "内盘",
			live: "实盘",
			loadFailed: "保证金账变记录加载失败",
			robot: "机器人",
			startTime: "开始时间",
			status: "状态",
			tableAria: "保证金账变记录",
			time: "时间",
			transferAmount: "划转金额",
			type: "类型",
			typeAgentTransfer: "划转金额",
			typeAgentTransferAllOut: "一键划出",
			typeClosePosition: "平仓",
			typeDeposit: "充值",
			typeFeeCommission: "手续费返佣",
			typeFundingFee: "资金费",
			typeHandlingFee: "手续费",
			typeLiquidation: "强平",
			typeLiquidationFee: "强平手续费",
			typeMarginDeposit: "保证金充值",
			typeMarginWithdraw: "保证金提现",
			typeOpenPosition: "开仓",
			typeRealizedPnl: "已实现盈亏",
			typeReverseTransferIn: "划入冲正",
			typeReverseTransferOut: "划出冲正",
			typeSimulatedReverseTransferIn: "内盘划入冲正",
			typeSimulatedReverseTransferOut: "内盘划出冲正",
			typeSimulatedTransferAllOut: "内盘用户全部划出",
			typeSimulatedTransferIn: "内盘用户划入",
			typeSimulatedTransferOut: "内盘用户划出",
			typeSystemDeduct: "后台扣除",
			typeSystemDeposit: "后台充值",
			typeTransferAllOut: "一键划入",
			typeTransferFreeze: "划转占用",
			typeTransferIn: "划出金额",
			typeTransferInRollback: "划入回滚",
			typeTransferOut: "划入金额",
			typeTransferOutRollback: "划出回滚",
			typeTransferRecharge: "划转充值",
			typeTransferRelease: "划转释放",
			typeTransferWithdraw: "划转提现",
			typeUserTypeConvert: "用户类型转换",
			typeUserTypeConvertEquityCredit: "用户实盘转内盘",
			typeUserTypeConvertEquityDebit: "用户内盘转实盘",
			typeUserTypeConvertEstimatedCloseFee: "转换平仓手续费",
			typeWithdrawFreeze: "提现冻结",
			typeWithdrawRejectRefund: "审核拒绝退回保证金",
			userType: "用户类型",
			userUid: "用户 UID",
			username: "用户名"
		},
		feeCommissions: {
			buy: "买入",
			commissionAmount: "返佣金额(U)",
			cross: "全仓",
			endTime: "结束时间",
			externalUserId: "外部用户 ID",
			filledAmount: "成交金额(U)",
			filledPrice: "成交均价",
			filledQuantity: "成交数量",
			filterSubtitle: "手续费返佣",
			filterTitle: "筛选",
			handlingFee: "手续费(U)",
			isolated: "逐仓",
			keyword: "关键词",
			keywordPlaceholder: "用户 UID/外部用户 ID/仓位委托编号",
			loadFailed: "手续费返佣数据加载失败",
			marginMode: "仓位",
			marginModeAll: "全仓/逐仓",
			orderId: "订单号",
			positionId: "仓位/委托编号",
			roleAll: "角色",
			roleMaker: "Maker",
			roleTaker: "Taker",
			roleType: "角色",
			sell: "卖出",
			side: "方向",
			sideAll: "买入/卖出",
			startTime: "开始时间",
			symbol: "合约",
			symbolPlaceholder: "交易对",
			tableAria: "手续费返佣明细",
			time: "时间",
			userUid: "用户 UID"
		},
		handlingFeeConfigs: {
			pendingConfirmation: "上一次手续费操作结果待确认，请先重试确认。",
			retryConfirmation: "重试确认",
			scopedDeleteDescription: "删除当前层配置后，同一 VIP 等级将按上级费率生效，已有订单费率保持不变。",
			actionFailed: "操作失败，请稍后重试",
			add: "新增",
			agentId: "代理商 ID",
			agentOwner: (e) => `代理 ID: ${e}`,
			cancel: "取消",
			cannotEdit: "无法修改",
			confirm: "确定",
			confirmDelete: "确认删除",
			createTitle: "新增手续费配置",
			deleteDescription: "删除后，当前手续费等级将立即失效，此操作不可撤销。",
			deleteMessage: "确认删除当前手续费等级?",
			deleteTitle: "删除手续费配置",
			edit: "编辑",
			editTitle: "修改手续费配置",
			formNote: "保存时会校验成交量门槛和手续费率；当前等级的 30 天成交量不包含最大值。",
			level: "等级",
			levelRequired: "请输入等级",
			makerFee: "Maker 手续费(%)",
			makerFeeInput: "Maker 手续费",
			makerFeePlaceholder: "请输入 Maker 手续费",
			makerFeeRequired: "请输入 Maker 手续费",
			nonNegativeNumber: "请输入有效的非负数字",
			operation: "操作",
			owner: "配置归属",
			platformDefault: "平台默认",
			remove: "删除",
			tableAria: "手续费配置",
			takerFee: "Taker 手续费(%)",
			takerFeeInput: "Taker 手续费",
			takerFeePlaceholder: "请输入 Taker 手续费",
			takerFeeRequired: "请输入 Taker 手续费",
			vipLevel: "VIP 等级",
			volume30d: "30 天成交量(USDT)",
			volumeMinimum: (e) => `不低于 ${e} USDT`,
			volumePlaceholder: "请输入成交量门槛",
			volumeRequired: "请输入 30 天成交量",
			volumeThreshold: "30 天成交量门槛"
		},
		conditionOrders: {
			all: "全部",
			buy: "买入",
			callbackRate: "回调率",
			canceled: "已取消",
			cancelOrder: "撤销条件委托",
			contract: "合约",
			cross: "全仓",
			endTime: "结束时间",
			filterSubtitle: "条件委托",
			filterTitle: "筛选",
			historyTableAria: "历史条件委托数据",
			historyTpSlTableAria: "历史止盈止损委托数据",
			inactive: "待激活",
			internal: "内盘",
			isolated: "逐仓",
			keyword: "关键词",
			keywordPlaceholder: "用户 UID/外部用户 ID/委托编号",
			lastPrice: "最新价格",
			leverage: "杠杆",
			limitOrder: "限价委托",
			live: "实盘",
			loadFailed: "获取条件委托失败",
			marginMode: "保证金模式",
			markPrice: "标记价格",
			marketOrder: "市价委托",
			marketPrice: "市价",
			matched: "已命中",
			nonReduceOnlyOption: "非只减仓",
			operation: "操作",
			orderId: "委托编号",
			orderPrice: "委托价格",
			orderQuantity: "委托数量",
			orderTime: "委托时间",
			pendingTrigger: "待触发",
			productCategory: "产品分类",
			productCategoryCrypto: "加密货币",
			reduceOnly: "只减仓",
			reduceOnlyOption: "只减仓",
			rejected: "已拒绝",
			robot: "机器人",
			sell: "卖出",
			side: "方向",
			startTime: "开始时间",
			stopLimit: "止损-限价",
			stopMarket: "止损-市价",
			symbolPlaceholder: "交易对",
			tableAria: "条件委托数据",
			takeProfitLimit: "止盈-限价",
			takeProfitMarket: "止盈-市价",
			tpSlFilterSubtitle: "止盈止损委托",
			tpSlTableAria: "止盈止损委托数据",
			trailingStop: "跟踪委托",
			triggerSettings: "触发设置",
			triggerStatus: "触发状态",
			triggered: "已触发",
			triggering: "触发中",
			triggerType: "触发类型",
			userType: "用户类型",
			userUid: "用户 UID",
			viewDetails: "查看详情"
		},
		currentOrders: {
			all: "全部",
			buy: "买入",
			canceled: "已撤销",
			cancelOrder: "撤销委托",
			contract: "合约",
			cross: "全仓",
			endTime: "结束时间",
			filled: "全部成交",
			filledQuantity: "成交数量",
			filterSubtitle: "当前委托",
			filterTitle: "筛选",
			internal: "内盘",
			isolated: "逐仓",
			keyword: "关键词",
			keywordPlaceholder: "用户 UID/外部用户 ID/委托编号",
			leverage: "杠杆",
			leveragePlaceholder: "杠杆倍数",
			limitMaker: "限价 Maker",
			limitOrder: "限价委托",
			live: "实盘",
			loadFailed: "获取当前委托失败",
			makerOnly: "只做 Maker",
			marginMode: "保证金模式",
			marketOrder: "市价委托",
			marketPrice: "市价",
			newOrder: "新建",
			no: "否",
			nonMakerOnly: "非 Maker",
			nonReduceOnly: "非只减仓",
			operation: "操作",
			orderId: "委托编号",
			orderPrice: "委托价格",
			orderQuantity: "委托数量",
			orderStatus: "委托状态",
			orderTime: "委托时间",
			orderType: "委托类型",
			partiallyFilled: "部分成交",
			partiallyFilledCanceled: "部分成交已撤销",
			pending: "待处理",
			productCategory: "产品分类",
			productCategoryCrypto: "加密货币",
			reduceOnly: "只减仓",
			rejected: "已拒绝",
			robot: "机器人",
			sell: "卖出",
			side: "方向",
			startTime: "开始时间",
			symbolPlaceholder: "交易对",
			tableAria: "当前委托数据",
			userType: "用户类型",
			userUid: "用户 UID",
			viewDetails: "查看详情",
			yes: "是"
		},
		historyOrders: {
			all: "全部",
			buy: "买入",
			canceled: "已撤销",
			contract: "合约",
			cross: "全仓",
			endTime: "结束时间",
			filled: "全部成交",
			filledQuantity: "成交数量",
			filterSubtitle: "历史委托",
			filterTitle: "筛选",
			internal: "内盘",
			isolated: "逐仓",
			keyword: "关键词",
			keywordPlaceholder: "用户 UID/外部用户 ID/委托编号",
			leverage: "杠杆",
			leveragePlaceholder: "杠杆倍数",
			limitMaker: "限价 Maker",
			limitOrder: "限价委托",
			live: "实盘",
			loadFailed: "获取历史委托失败",
			makerOnly: "只做 Maker",
			marginMode: "保证金模式",
			marketOrder: "市价委托",
			marketPrice: "市价",
			newOrder: "新建",
			no: "否",
			nonMakerOnly: "非 Maker",
			nonReduceOnly: "非只减仓",
			operation: "操作",
			orderId: "委托编号",
			orderPrice: "委托价格",
			orderQuantity: "委托数量",
			orderStatus: "委托状态",
			orderTime: "委托时间",
			orderType: "委托类型",
			partiallyFilled: "部分成交",
			partiallyFilledCanceled: "部分成交已撤销",
			pending: "待处理",
			productCategory: "产品分类",
			productCategoryCrypto: "加密货币",
			reduceOnly: "只减仓",
			rejected: "已拒绝",
			robot: "机器人",
			sell: "卖出",
			side: "方向",
			startTime: "开始时间",
			symbolPlaceholder: "交易对",
			tableAria: "历史委托数据",
			userType: "用户类型",
			userUid: "用户 UID",
			viewDetails: "查看详情",
			yes: "是"
		},
		currentPositions: {
			all: "全部",
			closePosition: "平仓",
			contract: "合约",
			cross: "全仓",
			entryPrice: "开仓价格",
			filterSubtitle: "当前仓位",
			filterTitle: "筛选",
			internal: "内盘",
			isolated: "逐仓",
			keyword: "关键词",
			keywordPlaceholder: "用户 UID/外部用户 ID/仓位 ID",
			leverage: "杠杆",
			leveragePlaceholder: "杠杆倍数",
			liquidationPrice: "预估强平价",
			live: "实盘",
			loadFailed: "获取当前仓位失败",
			long: "做多",
			marginMode: "保证金模式",
			markPrice: "标记价格",
			openTime: "开仓时间",
			operation: "操作",
			positionId: "仓位 ID",
			positionValue: "持仓价值(U)",
			productCategory: "产品分类",
			productCategoryCrypto: "加密货币",
			quantity: "持仓数量",
			returnRate: "回报率",
			robot: "机器人",
			short: "做空",
			side: "持仓方向",
			symbolPlaceholder: "交易对",
			tableAria: "持仓管理数据",
			unrealizedPnl: "未实现盈亏(U)",
			userType: "用户类型",
			userUid: "用户 UID",
			viewDetails: "查看详情"
		},
		historyPositions: {
			all: "全部",
			closePrice: "平仓价格",
			closeTime: "平仓时间",
			contract: "合约",
			cross: "全仓",
			entryCost: "开仓成本(U)",
			entryPrice: "开仓价格",
			externalUserId: "外部用户 ID",
			filterSubtitle: "历史仓位",
			filterTitle: "筛选",
			internal: "内盘",
			isolated: "逐仓",
			keyword: "关键词",
			keywordPlaceholder: "用户 UID/外部用户 ID/仓位 ID",
			leverage: "杠杆",
			leveragePlaceholder: "杠杆倍数",
			live: "实盘",
			loadFailed: "获取历史仓位失败",
			long: "买入",
			marginMode: "保证金模式",
			maxQuantity: "最大持仓数量",
			operation: "操作",
			pnl: "已实现盈亏(U)",
			positionId: "仓位 ID",
			productCategory: "产品分类",
			productCategoryCrypto: "加密货币",
			robot: "机器人",
			short: "卖出",
			side: "方向",
			status: "仓位状态",
			statusAll: "全部状态",
			statusClosed: "完全平仓",
			statusLiquidated: "强平平仓",
			statusLiquidating: "强平中",
			symbolPlaceholder: "交易对",
			tableAria: "历史仓位数据",
			timeRange: "平仓时间",
			tradfi: "传统金融",
			triggerLiquidation: "强平触发",
			triggerManual: "手动触发",
			triggerMode: "触发状态",
			triggerStopLoss: "止损触发",
			triggerTakeProfit: "止盈触发",
			userType: "用户类型",
			userUid: "用户 UID",
			viewDetails: "查看详情"
		},
		liquidations: {
			all: "全部",
			allCategories: "全部",
			allSides: "全部",
			averageExecutionPrice: "平均执行价",
			buy: "买入",
			contract: "合约",
			cross: "全仓",
			crypto: "加密货币",
			filled: "已成交",
			filterSubtitle: "强平记录",
			filterTitle: "筛选",
			internal: "内盘",
			isolated: "逐仓",
			keyword: "关键词",
			keywordPlaceholder: "用户 UID/外部用户 ID/仓位 ID",
			leverage: "杠杆",
			liquidationFee: "强平费(U)",
			liquidationQuantity: "强平数量",
			liquidationResult: "强平结果",
			live: "实盘",
			loadFailed: "获取强平记录失败",
			long: "做多",
			marginMode: "仓位模式",
			occurredAt: "发生时间",
			operation: "操作",
			positionId: "仓位 ID",
			productCategory: "产品分类",
			robot: "机器人",
			sell: "卖出",
			short: "做空",
			side: "方向",
			symbolPlaceholder: "交易对",
			tableAria: "强平记录列表",
			timeRange: "时间范围",
			tradfi: "传统金融",
			userType: "用户类型",
			userUid: "用户 UID",
			fullLiquidation: "全部平仓",
			handlingFee: "手续费(U)",
			noTradeDetails: "暂无强平成交明细",
			orderId: "强平单号",
			tradeAmount: "成交金额(U)",
			tradeDetails: "强平订单明细",
			tradeDetailsSummary: (e, t) => `${e} 个强平单 · 合计 ${t}`,
			tradeDialogSubtitle: (e) => `仓位 ${e} · 每个强平单聚合展示一次`,
			tradeDialogTitle: "强平成交记录",
			tradeLoadFailed: "获取强平成交记录失败",
			tradeLoading: "正在加载强平成交记录…",
			tradePrice: "成交均价",
			tradeQuantity: "成交数量",
			tradeRole: "成交角色",
			tradeSide: "方向",
			tradeStatus: "成交状态",
			tradeTime: "最后成交时间",
			triggerPrice: "强平触发价",
			viewDetail: "查看详情",
			viewDetailFor: (e) => `查看仓位 ${e} 的强平记录详情`,
			viewOrderTradesFor: (e) => `查看强平单号 ${e} 的成交记录`,
			viewPosition: "查看历史仓位",
			viewPositionFor: (e) => `查看仓位 ${e} 的历史记录`,
			viewTrades: "查看成交记录",
			viewTradesFor: (e) => `查看仓位 ${e} 的强平成交记录`
		},
		tradeFills: {
			all: "全部",
			allMarginModes: "全部",
			allRoles: "全部角色",
			allSides: "全部方向",
			buy: "买入",
			contract: "合约",
			cross: "全仓",
			externalUserId: "外部用户 ID",
			filterSubtitle: "历史成交",
			filterTitle: "筛选",
			handlingFee: "手续费(U)",
			internal: "内盘",
			isolated: "逐仓",
			keyword: "关键词",
			keywordPlaceholder: "用户 UID/外部用户 ID/订单号/仓位编号",
			live: "实盘",
			loadFailed: "获取历史成交失败",
			maker: "Maker",
			marginMode: "仓位模式",
			operation: "操作",
			orderId: "订单号",
			positionId: "仓位编号",
			price: "成交均价",
			productCategory: "产品分类",
			quantity: "成交数量",
			realizedPnl: "已实现盈利(U)",
			robot: "机器人",
			sell: "卖出",
			side: "方向",
			symbolPlaceholder: "交易对",
			tableAria: "历史成交数据",
			taker: "Taker",
			timeRange: "开始时间 / 结束时间",
			tradeRole: "成交角色",
			tradeTime: "成交时间",
			tradeValue: "成交金额(U)",
			userType: "用户类型",
			userUid: "用户 UID",
			viewDetail: "查看详情",
			viewDetailFor: (e) => `查看成交 ${e} 的详情`
		},
		onlineUsers: {
			all: "全部",
			allRecommendations: "全部推荐关系",
			days: (e) => `${e}天`,
			daysHours: (e, t) => `${e}天${t}小时`,
			externalUserId: "外部用户 ID",
			filterSubtitle: "在线用户",
			filterTitle: "筛选",
			hours: (e) => `${e}小时`,
			hoursMinutes: (e, t) => `${e}小时${t}分钟`,
			internal: "内盘",
			keyword: "关键词",
			keywordPlaceholder: "用户 UID/外部用户 ID/用户名",
			lastActiveTime: "最后活跃时间",
			lessThanMinute: "<1分钟",
			live: "实盘",
			loadFailed: "获取在线用户失败",
			loginIp: "登录 IP",
			loginTime: "登录时间",
			minutes: (e) => `${e}分钟`,
			onlineDuration: "在线时长",
			recommendation: "推荐关系",
			registerTime: "注册时间",
			robot: "机器人",
			tableAria: "在线用户数据",
			userType: "用户类型",
			userUid: "用户 UID",
			username: "用户名",
			vipLevel: "VIP 等级"
		},
		userAssets: {
			actions: "操作",
			all: "全部",
			availableBalance: "可用余额(U)",
			deduct: "扣减",
			deposit: "充值",
			externalUserId: "外部用户 ID",
			filterSubtitle: "用户资产",
			filterTitle: "筛选",
			internal: "内盘",
			keyword: "关键词",
			keywordPlaceholder: "用户 UID/外部用户 ID/用户名",
			live: "实盘",
			loadFailed: "获取用户资产失败",
			margin: "总保证金(U)",
			positionAmount: "持仓量(U)",
			positionPnl: "未实现盈亏(U)",
			recommendation: "推荐关系",
			robot: "机器人",
			tableAria: "用户资产数据",
			userType: "用户类型",
			userId: "ID",
			userUid: "用户 UID",
			username: "用户名",
			walletBalance: "钱包余额(U)"
		},
		users: {
			actions: "操作",
			all: "全部",
			cancelAllOrders: "全部撤单",
			closeAllPositions: "全部平仓",
			externalUserId: "外部用户 ID",
			filterSubtitle: "用户列表",
			filterTitle: "筛选",
			internal: "内盘",
			keyword: "关键词",
			keywordPlaceholder: "用户 UID/外部用户 ID/用户名",
			lastLoginTime: "最后登录时间",
			live: "实盘",
			loadFailed: "获取用户列表失败",
			loginIp: "登录 IP",
			registerTime: "注册时间",
			recommendation: "推荐关系",
			robot: "机器人",
			tableAria: "用户列表数据",
			userType: "用户类型",
			userUid: "用户 UID",
			username: "用户名",
			vipLevel: "VIP 等级"
		},
		userDetail: {
			accountBalance: "账户余额(U)",
			basicInfo: "用户基础信息",
			contract: "用户合约",
			currentList: (e) => `当前列表：${e}`,
			currentPage: "当前页面",
			currentSession: "当前会话",
			days: (e) => `${e}天`,
			daysHours: (e, t) => `${e}天${t}小时`,
			externalUserId: "外部用户 ID",
			fee30d: "30日手续费(U)",
			goToPage: "前往页面",
			hours: (e) => `${e}小时`,
			hoursMinutes: (e, t) => `${e}小时${t}分钟`,
			internal: "内盘",
			lastActiveTime: "最后活跃时间",
			lastContractTime: "最后合约时间",
			lastLoginIpRegion: "最后登录 IP / 地区",
			lastLoginTime: "最后登录时间",
			lessThanMinute: "<1分钟",
			live: "实盘",
			loadFailed: "用户详情加载失败，请稍后重试",
			loadFailedTitle: "用户详情加载失败",
			loading: "正在加载用户详情",
			loginInfo: "登录信息",
			loginIpRegion: "登录 IP / 地区",
			loginSummary: "用户登录信息",
			loginTime: "登录时间",
			minutes: (e) => `${e}分钟`,
			offline: "离线",
			offlineSession: "用户当前不在线，无在线时长",
			online: "在线",
			onlineDuration: "在线时长",
			orderCount: "委托数",
			pnl30d: "30日累计盈亏(U)",
			prediction: "用户预测",
			predictionLastAt: "最后预测时间",
			predictionLoseOrders: "未中奖订单",
			predictionNetProfit30d: "30日用户净盈亏(U)",
			predictionOrders30d: "30日订单",
			predictionPendingAmount: "待开奖金额(U)",
			predictionPendingOrders: "待开奖订单",
			predictionRefundOrders: "退款/作废订单",
			predictionReturn30d: "30日返还(U)",
			predictionStake30d: "30日下注(U)",
			predictionWinOrders: "中奖订单",
			positionAmount: "持仓量(U)",
			positionCount: "仓位数量",
			registerTime: "注册时间",
			retry: "重试",
			robot: "机器人",
			summary: "用户汇总",
			title: "用户详情",
			unrealizedPnl: "未实现盈亏(U)",
			updatedAt: (e) => `数据更新时间：${e}`,
			userUid: "用户 UID",
			username: "用户名"
		},
		progress: { label: "进度" },
		queryBar: {
			all: (e) => `${e}：全部`,
			ariaLabel: "查询条件",
			return: (e) => e.startsWith("返回") ? e : `返回${e}`,
			returnTitle: (e) => `${e}，恢复原筛选、分页和浏览位置`
		},
		select: {
			clear: "清空选择",
			filter: "筛选选项",
			loadFailed: "选项加载失败",
			loading: "正在加载…",
			noOptions: "没有可用选项",
			placeholder: "请选择"
		},
		sidebar: {
			ariaLabel: "侧栏导航",
			mobileTitle: "导航菜单",
			submenu: (e) => `${e}子菜单`
		},
		table: {
			collapseRow: (e) => `收起 ${e}`,
			defaultSort: (e) => `按${e}默认顺序排列`,
			expand: "展开",
			expandRow: (e) => `展开 ${e}`,
			loading: "正在加载…",
			selectAll: "选择全部行",
			selectRow: (e) => `选择 ${e}`,
			sortAscending: (e) => `按${e}升序排列`,
			sortDescending: (e) => `按${e}降序排列`
		},
		tag: { close: "关闭标签" },
		typography: {
			collapse: "收起",
			copy: "复制",
			copied: "已复制",
			expand: "展开"
		},
		upload: {
			acceptedTypes: (e) => `允许 ${e}`,
			chooseFile: "点击选择文件",
			chooseFiles: "选择上传文件",
			customRequest: "选择后可由自定义 request 处理",
			dragOrChoose: "拖拽文件到这里，或点击选择",
			fileTooLarge: (e) => `文件超过大小限制：${e}`,
			files: "上传文件",
			invalidType: (e) => `不支持文件类型：${e}`,
			preflightFailed: (e) => `上传前校验失败：${e}`,
			preflightRejected: (e) => `文件被上传前校验拒绝：${e}`,
			remove: (e) => `移除 ${e}`,
			retry: (e) => `重试 ${e}`,
			retryText: "重试",
			uploadFailed: (e) => `上传失败：${e}`
		}
	}
}, M = {
	"en-US": A,
	"zh-CN": j
}, N = Symbol("mm-ui-locale");
function P(e = "zh-CN") {
	let t = r(() => {
		let t = m(e) ? e.value : e;
		return M[t] ? t : "zh-CN";
	});
	return {
		locale: t,
		messages: r(() => M[t.value].messages)
	};
}
var F = P(), I = F;
function L() {
	return I;
}
function ne(e) {
	I = e;
}
function R() {
	return p(N, F);
}
//#endregion
//#region src/components/icon/extended-icons.ts
var re = {
	archive: [
		["rect", {
			width: "20",
			height: "5",
			x: "2",
			y: "3",
			rx: "1"
		}],
		["path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" }],
		["path", { d: "M10 12h4" }]
	],
	camera: [["path", { d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z" }], ["circle", {
		cx: "12",
		cy: "13",
		r: "3"
	}]],
	"circle-help": [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10"
		}],
		["path", { d: "M9.09 9a3 3 0 1 1 5.83 1c0 2-3 3-3 3" }],
		["path", { d: "M12 17h.01" }]
	],
	clock: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "M12 6v6l4 2" }]],
	download: [
		["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }],
		["path", { d: "M7 10l5 5 5-5" }],
		["path", { d: "M12 15V3" }]
	],
	ellipsis: [
		["circle", {
			cx: "5",
			cy: "12",
			r: "1"
		}],
		["circle", {
			cx: "12",
			cy: "12",
			r: "1"
		}],
		["circle", {
			cx: "19",
			cy: "12",
			r: "1"
		}]
	],
	"ellipsis-vertical": [
		["circle", {
			cx: "12",
			cy: "5",
			r: "1"
		}],
		["circle", {
			cx: "12",
			cy: "12",
			r: "1"
		}],
		["circle", {
			cx: "12",
			cy: "19",
			r: "1"
		}]
	],
	eraser: [
		["path", { d: "m7 21-4.3-4.3a2.4 2.4 0 0 1 0-3.4L13.3 2.7a2.4 2.4 0 0 1 3.4 0l4.6 4.6a2.4 2.4 0 0 1 0 3.4L11 21" }],
		["path", { d: "M22 21H7" }],
		["path", { d: "m5 11 9 9" }]
	],
	eye: [["path", { d: "M2.06 12.35a1 1 0 0 1 0-.7C3.42 7.51 7.36 5 12 5s8.58 2.51 9.94 6.65a1 1 0 0 1 0 .7C20.58 16.49 16.64 19 12 19S3.42 16.49 2.06 12.35" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "3"
	}]],
	"eye-off": [
		["path", { d: "m2 2 20 20" }],
		["path", { d: "M6.71 6.71a11.8 11.8 0 0 0-4.05 4.85 1 1 0 0 0 0 .88C4.25 15.94 7.65 18 12 18c1.16 0 2.24-.15 3.23-.44" }],
		["path", { d: "M10.73 5.08A9.8 9.8 0 0 1 12 5c4.35 0 7.75 2.06 9.34 5.56a1 1 0 0 1 0 .88 11.9 11.9 0 0 1-2.2 3.19" }],
		["circle", {
			cx: "12",
			cy: "12",
			r: "3"
		}]
	],
	fullscreen: [
		["path", { d: "M8 3H5a2 2 0 0 0-2 2v3" }],
		["path", { d: "M16 3h3a2 2 0 0 1 2 2v3" }],
		["path", { d: "M8 21H5a2 2 0 0 1-2-2v-3" }],
		["path", { d: "M16 21h3a2 2 0 0 0 2-2v-3" }]
	],
	"fullscreen-exit": [
		["path", { d: "M5 8h3V5" }],
		["path", { d: "M19 8h-3V5" }],
		["path", { d: "M5 16h3v3" }],
		["path", { d: "M19 16h-3v3" }]
	],
	handshake: [
		["path", { d: "m11 17 2 2a1 1 0 1 0 3-3" }],
		["path", { d: "m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" }],
		["path", { d: "m21 3 1 11h-2" }],
		["path", { d: "M3 3 2 14l6.5 6.5a1 1 0 0 0 3-3" }],
		["path", { d: "M3 4h8" }]
	],
	image: [
		["rect", {
			x: "3",
			y: "3",
			width: "18",
			height: "18",
			rx: "2"
		}],
		["circle", {
			cx: "9",
			cy: "9",
			r: "2"
		}],
		["path", { d: "m21 15-5-5L5 21" }]
	],
	"list-ordered": [
		["path", { d: "M11 5h10" }],
		["path", { d: "M11 12h10" }],
		["path", { d: "M11 19h10" }],
		["path", { d: "M4 4h1v5" }],
		["path", { d: "M4 9h2" }],
		["path", { d: "M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02" }]
	],
	mail: [["rect", {
		x: "2",
		y: "4",
		width: "20",
		height: "16",
		rx: "2"
	}], ["path", { d: "m22 7-8.99 5.73a2 2 0 0 1-2.02 0L2 7" }]],
	map: [
		["polygon", { points: "3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21 3 6" }],
		["line", {
			x1: "9",
			x2: "9",
			y1: "3",
			y2: "18"
		}],
		["line", {
			x1: "15",
			x2: "15",
			y1: "6",
			y2: "21"
		}]
	],
	"map-pin": [["path", { d: "M20 10c0 5-5.5 10.5-7.4 12.35a.85.85 0 0 1-1.2 0C9.5 20.5 4 15 4 10a8 8 0 0 1 16 0" }], ["circle", {
		cx: "12",
		cy: "10",
		r: "3"
	}]],
	mic: [
		["path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3" }],
		["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2" }],
		["line", {
			x1: "12",
			x2: "12",
			y1: "19",
			y2: "22"
		}]
	],
	phone: [["path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.56 2.81.69A2 2 0 0 1 22 16.92" }]],
	printer: [
		["path", { d: "M6 9V2h12v7" }],
		["path", { d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" }],
		["rect", {
			x: "6",
			y: "14",
			width: "12",
			height: "8"
		}]
	],
	"repeat-2": [
		["path", { d: "m2 9 3-3 3 3" }],
		["path", { d: "M5 6h11a4 4 0 0 1 4 4v1" }],
		["path", { d: "m22 15-3 3-3-3" }],
		["path", { d: "M19 18H8a4 4 0 0 1-4-4v-1" }]
	],
	"scan-line": [
		["path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }],
		["path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }],
		["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }],
		["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }],
		["path", { d: "M7 12h10" }]
	],
	"share-2": [
		["circle", {
			cx: "18",
			cy: "5",
			r: "3"
		}],
		["circle", {
			cx: "6",
			cy: "12",
			r: "3"
		}],
		["circle", {
			cx: "18",
			cy: "19",
			r: "3"
		}],
		["line", {
			x1: "8.59",
			x2: "15.42",
			y1: "10.51",
			y2: "6.49"
		}],
		["line", {
			x1: "8.59",
			x2: "15.42",
			y1: "13.49",
			y2: "17.51"
		}]
	],
	split: [
		["path", { d: "M16 3h5v5" }],
		["path", { d: "M8 3H3v5" }],
		["path", { d: "M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" }],
		["path", { d: "m15 9 6-6" }]
	],
	"timer-reset": [
		["path", { d: "M10 2h4" }],
		["path", { d: "M12 14v-4" }],
		["path", { d: "M4 13a8 8 0 0 1 8-7 8 8 0 1 1-5.3 14L4 17.6" }],
		["path", { d: "M9 17H4v5" }]
	],
	"undo-2": [["path", { d: "M9 14 4 9l5-5" }], ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 0 11H11" }]],
	"volume-2": [
		["polygon", { points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5" }],
		["path", { d: "M15.54 8.46a5 5 0 0 1 0 7.07" }],
		["path", { d: "M19.07 4.93a10 10 0 0 1 0 14.14" }]
	],
	"volume-x": [
		["polygon", { points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5" }],
		["line", {
			x1: "22",
			x2: "16",
			y1: "9",
			y2: "15"
		}],
		["line", {
			x1: "16",
			x2: "22",
			y1: "9",
			y2: "15"
		}]
	],
	workflow: [
		["rect", {
			width: "8",
			height: "8",
			x: "3",
			y: "3",
			rx: "2"
		}],
		["path", { d: "M7 11v4a2 2 0 0 0 2 2h4" }],
		["rect", {
			width: "8",
			height: "8",
			x: "13",
			y: "13",
			rx: "2"
		}]
	]
}, ie = {
	"folder-tree": [
		["path", { d: "M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z" }],
		["path", { d: "M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z" }],
		["path", { d: "M3 5a2 2 0 0 0 2 2h3" }],
		["path", { d: "M3 3v13a2 2 0 0 0 2 2h3" }]
	],
	newspaper: [
		["path", { d: "M15 18h-5" }],
		["path", { d: "M18 14h-8" }],
		["path", { d: "M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2" }],
		["rect", {
			width: "8",
			height: "4",
			x: "10",
			y: "6",
			rx: "1"
		}]
	],
	folders: [["path", { d: "M20 5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2.5a1.5 1.5 0 0 1 1.2.6l.6.8a1.5 1.5 0 0 0 1.2.6z" }], ["path", { d: "M3 8.268a2 2 0 0 0-1 1.738V19a2 2 0 0 0 2 2h11a2 2 0 0 0 1.732-1" }]],
	"graduation-cap": [
		["path", { d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" }],
		["path", { d: "M22 10v6" }],
		["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5" }]
	],
	"folder-search": [
		["path", { d: "M10.7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v4.1" }],
		["path", { d: "m21 21-1.9-1.9" }],
		["circle", {
			cx: "17",
			cy: "17",
			r: "3"
		}]
	],
	"message-square-more": [
		["path", { d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" }],
		["path", { d: "M12 11h.01" }],
		["path", { d: "M16 11h.01" }],
		["path", { d: "M8 11h.01" }]
	],
	"folder-cog": [
		["path", { d: "M10.3 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.98a2 2 0 0 1 1.69.9l.66 1.2A2 2 0 0 0 12 6h8a2 2 0 0 1 2 2v3.3" }],
		["path", { d: "m14.305 19.53.923-.382" }],
		["path", { d: "m15.228 16.852-.923-.383" }],
		["path", { d: "m16.852 15.228-.383-.923" }],
		["path", { d: "m16.852 20.772-.383.924" }],
		["path", { d: "m19.148 15.228.383-.923" }],
		["path", { d: "m19.53 21.696-.382-.924" }],
		["path", { d: "m20.772 16.852.924-.383" }],
		["path", { d: "m20.772 19.148.924.383" }],
		["circle", {
			cx: "18",
			cy: "18",
			r: "3"
		}]
	],
	"panel-top-open": [
		["rect", {
			width: "18",
			height: "18",
			x: "3",
			y: "3",
			rx: "2"
		}],
		["path", { d: "M3 9h18" }],
		["path", { d: "m15 14-3 3-3-3" }]
	],
	"monitor-cog": [
		["path", { d: "M12 17v4" }],
		["path", { d: "m14.305 7.53.923-.382" }],
		["path", { d: "m15.228 4.852-.923-.383" }],
		["path", { d: "m16.852 3.228-.383-.924" }],
		["path", { d: "m16.852 8.772-.383.923" }],
		["path", { d: "m19.148 3.228.383-.924" }],
		["path", { d: "m19.53 9.696-.382-.924" }],
		["path", { d: "m20.772 4.852.924-.383" }],
		["path", { d: "m20.772 7.148.924.383" }],
		["path", { d: "M22 13v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7" }],
		["path", { d: "M8 21h8" }],
		["circle", {
			cx: "18",
			cy: "6",
			r: "3"
		}]
	],
	languages: [
		["path", { d: "m5 8 6 6" }],
		["path", { d: "m4 14 6-6 2-3" }],
		["path", { d: "M2 5h12" }],
		["path", { d: "M7 2h1" }],
		["path", { d: "m22 22-5-10-5 10" }],
		["path", { d: "M14 18h6" }]
	]
}, ae = {
	"clipboard-check": [
		["rect", {
			width: "8",
			height: "4",
			x: "8",
			y: "2",
			rx: "1",
			ry: "1"
		}],
		["path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }],
		["path", { d: "m9 14 2 2 4-4" }]
	],
	"flask-conical": [
		["path", { d: "M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" }],
		["path", { d: "M6.453 15h11.094" }],
		["path", { d: "M8.5 2h7" }]
	],
	"trending-down": [["path", { d: "M16 17h6v-6" }], ["path", { d: "m22 17-8.5-8.5-5 5L2 7" }]],
	"file-pen-line": [
		["path", { d: "M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z" }],
		["path", { d: "M14.487 7.858A1 1 0 0 1 14 7V2" }],
		["path", { d: "M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516" }],
		["path", { d: "M8 18h1" }]
	],
	medal: [
		["path", { d: "M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" }],
		["path", { d: "M11 12 5.12 2.2" }],
		["path", { d: "m13 12 5.88-9.8" }],
		["path", { d: "M8 7h8" }],
		["circle", {
			cx: "12",
			cy: "17",
			r: "5"
		}],
		["path", { d: "M12 18v-2h-.5" }]
	],
	monitor: [
		["rect", {
			width: "20",
			height: "14",
			x: "2",
			y: "3",
			rx: "2"
		}],
		["line", {
			x1: "8",
			x2: "16",
			y1: "21",
			y2: "21"
		}],
		["line", {
			x1: "12",
			x2: "12",
			y1: "17",
			y2: "21"
		}]
	],
	"calendar-clock": [
		["path", { d: "M16 14v2.2l1.6 1" }],
		["path", { d: "M16 2v3" }],
		["path", { d: "M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338" }],
		["path", { d: "M3 9h5.859" }],
		["path", { d: "M8 2v3" }],
		["circle", {
			cx: "16",
			cy: "16",
			r: "6"
		}]
	],
	waves: [
		["path", { d: "M2 12q2.5 2 5 0t5 0 5 0 5 0" }],
		["path", { d: "M2 19q2.5 2 5 0t5 0 5 0 5 0" }],
		["path", { d: "M2 5q2.5 2 5 0t5 0 5 0 5 0" }]
	],
	files: [
		["path", { d: "M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" }],
		["path", { d: "M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z" }],
		["path", { d: "M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1" }]
	],
	blocks: [["path", { d: "M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" }], ["rect", {
		height: "8",
		rx: "1",
		width: "8",
		x: "14",
		y: "2"
	}]],
	gauge: [["path", { d: "m12 14 4-4" }], ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0" }]],
	timer: [
		["line", {
			x1: "10",
			x2: "14",
			y1: "2",
			y2: "2"
		}],
		["line", {
			x1: "12",
			x2: "15",
			y1: "14",
			y2: "11"
		}],
		["circle", {
			cx: "12",
			cy: "14",
			r: "8"
		}]
	],
	"briefcase-business": [
		["path", { d: "M12 12h.01" }],
		["path", { d: "M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" }],
		["path", { d: "M22 13a18.15 18.15 0 0 1-20 0" }],
		["rect", {
			height: "14",
			rx: "2",
			width: "20",
			x: "2",
			y: "6"
		}]
	],
	radio: [
		["path", { d: "M16.247 7.761a6 6 0 0 1 0 8.478" }],
		["path", { d: "M19.075 4.933a10 10 0 0 1 0 14.134" }],
		["path", { d: "M4.925 19.067a10 10 0 0 1 0-14.134" }],
		["path", { d: "M7.753 16.239a6 6 0 0 1 0-8.478" }],
		["circle", {
			cx: "12",
			cy: "12",
			r: "2"
		}]
	],
	target: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10"
		}],
		["circle", {
			cx: "12",
			cy: "12",
			r: "6"
		}],
		["circle", {
			cx: "12",
			cy: "12",
			r: "2"
		}]
	],
	"chart-pie": [["path", { d: "M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" }], ["path", { d: "M21.21 15.89A10 10 0 1 1 8 2.83" }]],
	wallet: [["path", { d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" }], ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" }]],
	"book-open-text": [
		["path", { d: "M12 5v16" }],
		["path", { d: "M16 13h2" }],
		["path", { d: "M16 9h2" }],
		["path", { d: "M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" }],
		["path", { d: "M6 13h2" }],
		["path", { d: "M6 9h2" }]
	],
	tags: [
		["path", { d: "M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z" }],
		["path", { d: "M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193" }],
		["circle", {
			cx: "10.5",
			cy: "6.5",
			fill: "currentColor",
			r: ".5"
		}]
	],
	"chart-spline": [["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }], ["path", { d: "M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7" }]],
	percent: [
		["line", {
			x1: "19",
			x2: "5",
			y1: "5",
			y2: "19"
		}],
		["circle", {
			cx: "6.5",
			cy: "6.5",
			r: "2.5"
		}],
		["circle", {
			cx: "17.5",
			cy: "17.5",
			r: "2.5"
		}]
	],
	"layers-3": [
		["path", { d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" }],
		["path", { d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" }],
		["path", { d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" }]
	],
	"gamepad-2": [
		["line", {
			x1: "6",
			x2: "10",
			y1: "11",
			y2: "11"
		}],
		["line", {
			x1: "8",
			x2: "8",
			y1: "9",
			y2: "13"
		}],
		["line", {
			x1: "15",
			x2: "15.01",
			y1: "12",
			y2: "12"
		}],
		["line", {
			x1: "18",
			x2: "18.01",
			y1: "10",
			y2: "10"
		}],
		["path", { d: "M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" }]
	],
	"user-round-check": [
		["path", { d: "M2 21a8 8 0 0 1 13.292-6" }],
		["circle", {
			cx: "10",
			cy: "8",
			r: "5"
		}],
		["path", { d: "m16 19 2 2 4-4" }]
	],
	palette: [
		["path", { d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" }],
		["circle", {
			cx: "13.5",
			cy: "6.5",
			fill: "currentColor",
			r: ".5"
		}],
		["circle", {
			cx: "17.5",
			cy: "10.5",
			fill: "currentColor",
			r: ".5"
		}],
		["circle", {
			cx: "6.5",
			cy: "12.5",
			fill: "currentColor",
			r: ".5"
		}],
		["circle", {
			cx: "8.5",
			cy: "7.5",
			fill: "currentColor",
			r: ".5"
		}]
	],
	"messages-square": [["path", { d: "M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" }], ["path", { d: "M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1" }]],
	"toggle-right": [["circle", {
		cx: "15",
		cy: "12",
		r: "3"
	}], ["rect", {
		height: "14",
		rx: "7",
		width: "20",
		x: "2",
		y: "5"
	}]],
	"log-in": [
		["path", { d: "m10 17 5-5-5-5" }],
		["path", { d: "M15 12H3" }],
		["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" }]
	]
}, oe = {
	"layout-dashboard": [
		["rect", {
			width: "7",
			height: "9",
			x: "3",
			y: "3",
			rx: "1"
		}],
		["rect", {
			width: "7",
			height: "5",
			x: "14",
			y: "3",
			rx: "1"
		}],
		["rect", {
			width: "7",
			height: "9",
			x: "14",
			y: "12",
			rx: "1"
		}],
		["rect", {
			width: "7",
			height: "5",
			x: "3",
			y: "16",
			rx: "1"
		}]
	],
	users: [
		["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }],
		["path", { d: "M16 3.128a4 4 0 0 1 0 7.744" }],
		["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87" }],
		["circle", {
			cx: "9",
			cy: "7",
			r: "4"
		}]
	],
	"wallet-cards": [
		["path", { d: "M3 11h3.75a2 2 0 0 1 1.6.8l.45.6a4 4 0 0 0 6.4 0l.45-.6a2 2 0 0 1 1.6-.8H21" }],
		["path", { d: "M3 7h18" }],
		["rect", {
			x: "3",
			y: "3",
			width: "18",
			height: "18",
			rx: "2"
		}]
	],
	"file-bar-chart": [
		["path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }],
		["path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }],
		["path", { d: "M8 18v-2" }],
		["path", { d: "M12 18v-4" }],
		["path", { d: "M16 18v-6" }]
	],
	settings: [["path", { d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "3"
	}]],
	handshake: [
		["path", { d: "m11 17 2 2a1 1 0 1 0 3-3" }],
		["path", { d: "m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" }],
		["path", { d: "m21 3 1 11h-2" }],
		["path", { d: "M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" }],
		["path", { d: "M3 4h8" }]
	],
	"hand-coins": [
		["path", { d: "M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" }],
		["path", { d: "m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" }],
		["path", { d: "m2 16 6 6" }],
		["circle", {
			cx: "16",
			cy: "9",
			r: "2.9"
		}],
		["circle", {
			cx: "6",
			cy: "5",
			r: "3"
		}]
	],
	coins: [
		["path", { d: "M13.744 17.736a6 6 0 1 1-7.48-7.48" }],
		["path", { d: "M15 6h1v4" }],
		["path", { d: "m6.134 14.768.866-.5 2 3.464" }],
		["circle", {
			cx: "16",
			cy: "8",
			r: "6"
		}]
	],
	"list-checks": [
		["path", { d: "M13 5h8" }],
		["path", { d: "M13 12h8" }],
		["path", { d: "M13 19h8" }],
		["path", { d: "m3 17 2 2 4-4" }],
		["path", { d: "m3 7 2 2 4-4" }]
	],
	"settings-2": [
		["path", { d: "M14 17H5" }],
		["path", { d: "M19 7h-9" }],
		["circle", {
			cx: "17",
			cy: "17",
			r: "3"
		}],
		["circle", {
			cx: "7",
			cy: "7",
			r: "3"
		}]
	],
	"badge-dollar-sign": [
		["path", { d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" }],
		["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" }],
		["path", { d: "M12 18V6" }]
	],
	route: [
		["path", { d: "M9 5h8.5a1 1 0 010 7h-11a1 1 0 000 7H15" }],
		["circle", {
			cx: "18",
			cy: "19",
			r: "3"
		}],
		["circle", {
			cx: "6",
			cy: "5",
			r: "3"
		}]
	],
	"circle-help": [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10"
		}],
		["path", { d: "M9 9.5a3 2.5 0 016 0c0 2-2 2-3 3.5" }],
		["path", { d: "M12 17h.01" }]
	],
	megaphone: [
		["path", { d: "M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" }],
		["path", { d: "M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" }],
		["path", { d: "M8 6v8" }]
	],
	scale: [
		["path", { d: "M12 3v18" }],
		["path", { d: "m19 8 3 8a5 5 0 0 1-6 0zV7" }],
		["path", { d: "M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1" }],
		["path", { d: "m5 8 3 8a5 5 0 0 1-6 0zV7" }],
		["path", { d: "M7 21h10" }]
	],
	"shield-check": [["path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }], ["path", { d: "m9 12 2 2 4-4" }]],
	"building-2": [
		["path", { d: "M10 12h4" }],
		["path", { d: "M10 8h4" }],
		["path", { d: "M14 21v-3a2 2 0 0 0-4 0v3" }],
		["path", { d: "M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" }],
		["path", { d: "M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" }]
	]
}, z = {
	...re,
	...ie,
	...ae,
	activity: [["path", { d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" }]],
	alert: [
		["path", { d: "M12 3 2.7 20h18.6L12 3Z" }],
		["path", { d: "M12 9v4" }],
		["path", { d: "M12 17h.01" }]
	],
	"arrow-down": [["path", { d: "M12 5v14" }], ["path", { d: "m19 12-7 7-7-7" }]],
	"arrow-down-to-line": [
		["path", { d: "M12 17V3" }],
		["path", { d: "m6 11 6 6 6-6" }],
		["path", { d: "M19 21H5" }]
	],
	"arrow-left": [["path", { d: "m12 19-7-7 7-7" }], ["path", { d: "M19 12H5" }]],
	"arrow-left-right": [
		["path", { d: "M8 3 4 7l4 4" }],
		["path", { d: "M4 7h16" }],
		["path", { d: "m16 21 4-4-4-4" }],
		["path", { d: "M20 17H4" }]
	],
	"arrow-right": [["path", { d: "m9 18 6-6-6-6" }]],
	"arrow-up": [["path", { d: "m5 12 7-7 7 7" }], ["path", { d: "M12 19V5" }]],
	"arrow-up-down": [
		["path", { d: "m21 16-4 4-4-4" }],
		["path", { d: "M17 20V4" }],
		["path", { d: "m3 8 4-4 4 4" }],
		["path", { d: "M7 4v16" }]
	],
	"arrow-up-right": [["path", { d: "M7 7h10v10" }], ["path", { d: "M7 17 17 7" }]],
	"arrow-up-to-line": [
		["path", { d: "M5 3h14" }],
		["path", { d: "m18 13-6-6-6 6" }],
		["path", { d: "M12 7v14" }]
	],
	"badge-dollar-sign": [["path", { d: "M12 2 15 5l4-.5.5 4L22 12l-2.5 3.5-.5 4-4-.5-3 3-3-3-4 .5-.5-4L2 12l2.5-3.5.5-4 4 .5z" }], ["path", { d: "M15 9h-5a1.5 1.5 0 0 0 0 3h4a1.5 1.5 0 0 1 0 3H9M12 7v10" }]],
	ban: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "M4.929 4.929 19.07 19.071" }]],
	banknote: [
		["rect", {
			x: "2",
			y: "6",
			width: "20",
			height: "12",
			rx: "2"
		}],
		["circle", {
			cx: "12",
			cy: "12",
			r: "2"
		}],
		["path", { d: "M6 10h.01M18 14h.01" }]
	],
	"bar-chart-3": [["path", { d: "M3 3v18h18" }], ["path", { d: "M8 17v-6M13 17V7M18 17V4" }]],
	bell: [["path", { d: "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" }], ["path", { d: "M10 21h4" }]],
	"building-2": [["path", { d: "M3 21h18M6 21V4h9v17M15 8h3v13M9 8h2M9 12h2M9 16h2" }]],
	calendar: [["rect", {
		x: "3",
		y: "5",
		width: "18",
		height: "16",
		rx: "2"
	}], ["path", { d: "M16 3v4M8 3v4M3 11h18" }]],
	"candlestick-chart": [
		["path", { d: "M9 5v4" }],
		["rect", {
			x: "7",
			y: "9",
			width: "4",
			height: "6",
			rx: "1"
		}],
		["path", { d: "M9 15v2" }],
		["path", { d: "M17 3v2" }],
		["rect", {
			x: "15",
			y: "5",
			width: "4",
			height: "8",
			rx: "1"
		}],
		["path", { d: "M17 13v3" }],
		["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }]
	],
	"chart-candlestick": [
		["path", { d: "M9 5v4" }],
		["rect", {
			x: "7",
			y: "9",
			width: "4",
			height: "6",
			rx: "1"
		}],
		["path", { d: "M9 15v2" }],
		["path", { d: "M17 3v2" }],
		["rect", {
			x: "15",
			y: "5",
			width: "4",
			height: "8",
			rx: "1"
		}],
		["path", { d: "M17 13v3" }],
		["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }]
	],
	"chart-no-axes-combined": [
		["path", { d: "M12 16v5" }],
		["path", { d: "M16 14.639V21" }],
		["path", { d: "M20 10.656V21" }],
		["path", { d: "m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15" }],
		["path", { d: "M4 18.463V21" }],
		["path", { d: "M8 14.656V21" }]
	],
	check: [["path", { d: "m5 12 4 4L19 6" }]],
	chevron: [["path", { d: "m9 18 6-6-6-6" }]],
	"chevron-down": [["path", { d: "m6 9 6 6 6-6" }]],
	"chevron-left": [["path", { d: "m15 18-6-6 6-6" }]],
	"chevron-right": [["path", { d: "m9 18 6-6-6-6" }]],
	"chevron-up": [["path", { d: "m18 15-6-6-6 6" }]],
	"circle-arrow-up": [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10"
		}],
		["path", { d: "m16 12-4-4-4 4" }],
		["path", { d: "M12 16V8" }]
	],
	"circle-check": [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "m9 12 2 2 4-4" }]],
	"circle-check-big": [["path", { d: "M21.801 10A10 10 0 1 1 17 3.335" }], ["path", { d: "m9 11 3 3L22 4" }]],
	"circle-dollar-sign": [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 6v12" }]],
	"circle-pause": [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10"
		}],
		["line", {
			x1: "10",
			x2: "10",
			y1: "15",
			y2: "9"
		}],
		["line", {
			x1: "14",
			x2: "14",
			y1: "15",
			y2: "9"
		}]
	],
	"circle-x": [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10"
		}],
		["path", { d: "m15 9-6 6" }],
		["path", { d: "m9 9 6 6" }]
	],
	"clipboard-list": [["rect", {
		x: "5",
		y: "4",
		width: "14",
		height: "18",
		rx: "2"
	}], ["path", { d: "M9 4V2h6v2M9 9h6M9 13h6M9 17h4" }]],
	close: [["path", { d: "M18 6 6 18M6 6l12 12" }]],
	coins: [["circle", {
		cx: "8",
		cy: "8",
		r: "6"
	}], ["path", { d: "M18 8a6 6 0 1 1-6 6" }]],
	columns: [["rect", {
		x: "3",
		y: "3",
		width: "18",
		height: "18",
		rx: "2"
	}], ["path", { d: "M9 3v18M15 3v18" }]],
	copy: [["rect", {
		width: "14",
		height: "14",
		x: "8",
		y: "8",
		rx: "2",
		ry: "2"
	}], ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }]],
	crown: [["path", { d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" }], ["path", { d: "M5 21h14" }]],
	database: [["ellipse", {
		cx: "12",
		cy: "5",
		rx: "8",
		ry: "3"
	}], ["path", { d: "M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" }]],
	down: [["path", { d: "m6 9 6 6 6-6" }]],
	"external-link": [
		["path", { d: "M15 3h6v6" }],
		["path", { d: "M10 14 21 3" }],
		["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }]
	],
	"file-bar-chart": [["path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }], ["path", { d: "M14 2v6h6M8 18v-3M12 18v-6M16 18v-4" }]],
	"file-chart-column": [["path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }], ["path", { d: "M14 2v6h6M8 18v-3M12 18v-6M16 18v-4" }]],
	"file-check-2": [["path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }], ["path", { d: "M14 2v6h6m-11 7 2 2 4-4" }]],
	"file-clock": [
		["path", { d: "M14 2H6a2 2 0 0 0-2 2v6M14 2v6h6v3" }],
		["circle", {
			cx: "12",
			cy: "17",
			r: "5"
		}],
		["path", { d: "M12 14v3l2 1" }]
	],
	"file-text": [["path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }], ["path", { d: "M14 2v6h6M8 13h8M8 17h8M8 9h2" }]],
	filter: [["path", { d: "M4 5h16M7 12h10M10 19h4" }]],
	gift: [["rect", {
		x: "3",
		y: "8",
		width: "18",
		height: "13",
		rx: "2"
	}], ["path", { d: "M12 8v13M3 12h18M7.5 8C5 8 4 6.5 5 5s3.5 0 7 3M16.5 8C19 8 20 6.5 19 5s-3.5 0-7 3" }]],
	globe: [["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}], ["path", { d: "M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" }]],
	"grid-3x3": [
		["rect", {
			width: "18",
			height: "18",
			x: "3",
			y: "3",
			rx: "2"
		}],
		["path", { d: "M3 9h18" }],
		["path", { d: "M3 15h18" }],
		["path", { d: "M9 3v18" }],
		["path", { d: "M15 3v18" }]
	],
	"hand-coins": [
		["path", { d: "M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.2.2-1.6.7L3 17" }],
		["path", { d: "m7 21 1.6-1.4c.4-.4 1-.6 1.6-.6H15c1.1 0 2.1-.4 2.8-1.2L22 13.8" }],
		["path", { d: "M2 16l6 6" }],
		["circle", {
			cx: "16",
			cy: "6",
			r: "4"
		}]
	],
	history: [
		["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }],
		["path", { d: "M3 3v5h5" }],
		["path", { d: "M12 7v5l4 2" }]
	],
	"id-card": [
		["rect", {
			x: "3",
			y: "5",
			width: "18",
			height: "14",
			rx: "2"
		}],
		["circle", {
			cx: "8",
			cy: "10",
			r: "2"
		}],
		["path", { d: "M6 15c.7-1.3 1.7-2 3-2s2.3.7 3 2M14 9h4M14 13h4" }]
	],
	inbox: [["polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12" }], ["path", { d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" }]],
	info: [
		["path", { d: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" }],
		["path", { d: "M12 11v6" }],
		["path", { d: "M12 7h.01" }]
	],
	key: [["circle", {
		cx: "7.5",
		cy: "15.5",
		r: "5.5"
	}], ["path", { d: "m21 2-9.6 9.6M15 6l3 3M18 3l3 3" }]],
	"key-round": [["circle", {
		cx: "7.5",
		cy: "15.5",
		r: "5.5"
	}], ["path", { d: "m21 2-9.6 9.6M15 6l3 3M18 3l3 3" }]],
	landmark: [["path", { d: "m3 10 9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18" }]],
	"layout-dashboard": [
		["rect", {
			x: "3",
			y: "3",
			width: "7",
			height: "7"
		}],
		["rect", {
			x: "14",
			y: "3",
			width: "7",
			height: "7"
		}],
		["rect", {
			x: "3",
			y: "14",
			width: "7",
			height: "7"
		}],
		["rect", {
			x: "14",
			y: "14",
			width: "7",
			height: "7"
		}]
	],
	left: [["path", { d: "m15 18-6-6 6-6" }]],
	"link-2": [
		["path", { d: "M9 17H7A5 5 0 0 1 7 7h2" }],
		["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2" }],
		["line", {
			x1: "8",
			x2: "16",
			y1: "12",
			y2: "12"
		}]
	],
	"line-chart": [["path", { d: "M3 3v18h18" }], ["path", { d: "m7 16 4-5 4 3 5-7" }]],
	list: [
		["path", { d: "M3 5h.01" }],
		["path", { d: "M3 12h.01" }],
		["path", { d: "M3 19h.01" }],
		["path", { d: "M8 5h13" }],
		["path", { d: "M8 12h13" }],
		["path", { d: "M8 19h13" }]
	],
	"list-checks": [["path", { d: "m3 5 2 2 4-4M3 12l2 2 4-4M3 19l2 2 4-4M13 6h8M13 13h8M13 20h8" }]],
	"loader-circle": [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }]],
	loading: [["path", { d: "M21 12a9 9 0 1 1-9-9" }]],
	"lock-keyhole": [
		["circle", {
			cx: "12",
			cy: "16",
			r: "1"
		}],
		["rect", {
			x: "3",
			y: "10",
			width: "18",
			height: "12",
			rx: "2"
		}],
		["path", { d: "M7 10V7a5 5 0 0 1 10 0v3" }]
	],
	logout: [["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }], ["path", { d: "m16 17 5-5-5-5M21 12H9" }]],
	megaphone: [["path", { d: "m3 11 15-5v12L3 13zM11.6 15.5 13 21H8l-1.5-6" }]],
	menu: [["path", { d: "M4 6h16M4 12h16M4 18h16" }]],
	"monitor-smartphone": [
		["path", { d: "M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8" }],
		["path", { d: "M10 19v-3.96 3.15" }],
		["path", { d: "M7 19h5" }],
		["rect", {
			width: "6",
			height: "10",
			x: "16",
			y: "12",
			rx: "2"
		}]
	],
	moon: [["path", { d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" }]],
	"mouse-pointer-click": [
		["path", { d: "M14 4.1 12 6" }],
		["path", { d: "m5.1 8-2.9-.8" }],
		["path", { d: "m6 12-1.9 2" }],
		["path", { d: "M7.2 2.2 8 5.1" }],
		["path", { d: "M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" }]
	],
	network: [
		["circle", {
			cx: "12",
			cy: "5",
			r: "3"
		}],
		["circle", {
			cx: "5",
			cy: "19",
			r: "3"
		}],
		["circle", {
			cx: "19",
			cy: "19",
			r: "3"
		}],
		["path", { d: "M12 8v4M5 16v-4h14v4" }]
	],
	panel: [["rect", {
		x: "3",
		y: "3",
		width: "18",
		height: "18",
		rx: "2"
	}], ["path", { d: "M15 3v18M8 9l3 3-3 3" }]],
	"panel-left-close": [
		["rect", {
			x: "3",
			y: "3",
			width: "18",
			height: "18",
			rx: "2"
		}],
		["path", { d: "M7 3v18" }],
		["path", { d: "M14.5 8.5 11 12l3.5 3.5" }]
	],
	"panel-right-open": [
		["rect", {
			x: "3",
			y: "3",
			width: "18",
			height: "18",
			rx: "2"
		}],
		["path", { d: "M17 3v18" }],
		["path", { d: "M9.5 8.5 13 12l-3.5 3.5" }]
	],
	"party-popper": [
		["path", { d: "M5.8 11.3 2 22l10.7-3.8" }],
		["path", { d: "m4 3 1.5 1.5M14 2l-1 2.5M21 9l-2.5 1M11 7l6 6" }],
		["path", { d: "M16 3c3 1 5 3 5 6" }]
	],
	plug: [["path", { d: "M12 22v-5M9 8V2M15 8V2M18 8v4a6 6 0 0 1-12 0V8z" }]],
	"plug-zap": [
		["path", { d: "M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z" }],
		["path", { d: "m2 22 3-3" }],
		["path", { d: "M7.5 13.5 10 11" }],
		["path", { d: "M10.5 16.5 13 14" }],
		["path", { d: "m18 3-4 4h6l-4 4" }]
	],
	plus: [["path", { d: "M5 12h14" }], ["path", { d: "M12 5v14" }]],
	"radio-tower": [
		["path", { d: "M4.9 16.1C1 12.2 1 5.8 4.9 1.9" }],
		["path", { d: "M7.8 4.7a6.14 6.14 0 0 0-.8 7.5" }],
		["circle", {
			cx: "12",
			cy: "9",
			r: "2"
		}],
		["path", { d: "M16.2 4.8c2 2 2.26 5.11.8 7.47" }],
		["path", { d: "M19.1 1.9a9.96 9.96 0 0 1 0 14.1" }],
		["path", { d: "M9.5 18h5" }],
		["path", { d: "m8 22 4-11 4 11" }]
	],
	"receipt-text": [["path", { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z" }], ["path", { d: "M8 8h8M8 12h8M8 16h5" }]],
	refresh: [
		["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }],
		["path", { d: "M21 3v5h-5" }],
		["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }],
		["path", { d: "M8 16H3v5" }]
	],
	"refresh-cw": [
		["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }],
		["path", { d: "M21 3v5h-5" }],
		["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }],
		["path", { d: "M8 16H3v5" }]
	],
	right: [["path", { d: "m9 18 6-6-6-6" }]],
	rocket: [["path", { d: "M4.5 16.5c-1.5 1.3-2 4-2 4s2.7-.5 4-2M15 9l-6 6M14 4c3-2 6-2 6-2s0 3-2 6l-6 6-4-4z" }], ["path", { d: "M9 5H5l-3 3 6 2M19 15v4l-3 3-2-6" }]],
	rotate: [["path", { d: "M3 12a9 9 0 1 0 3-6.7L3 8" }], ["path", { d: "M3 3v5h5" }]],
	"rotate-ccw": [["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }], ["path", { d: "M3 3v5h5" }]],
	"rotate-cw": [["path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" }], ["path", { d: "M21 3v5h-5" }]],
	route: [
		["circle", {
			cx: "6",
			cy: "19",
			r: "3"
		}],
		["circle", {
			cx: "18",
			cy: "5",
			r: "3"
		}],
		["path", { d: "M9 19h2a4 4 0 0 0 4-4V9" }]
	],
	save: [
		["path", { d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" }],
		["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" }],
		["path", { d: "M7 3v4a1 1 0 0 0 1 1h7" }]
	],
	scale: [["path", { d: "m16 16 3-8 3 8a3 3 0 0 1-6 0ZM2 16l3-8 3 8a3 3 0 0 1-6 0ZM12 3v18M3 7h18" }]],
	"scroll-text": [
		["path", { d: "M15 12h-5" }],
		["path", { d: "M15 8h-5" }],
		["path", { d: "M19 17V5a2 2 0 0 0-2-2H4" }],
		["path", { d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" }]
	],
	search: [["circle", {
		cx: "11",
		cy: "11",
		r: "8"
	}], ["path", { d: "m21 21-4.3-4.3" }]],
	"search-check": [
		["path", { d: "m8 11 2 2 4-4" }],
		["circle", {
			cx: "11",
			cy: "11",
			r: "8"
		}],
		["path", { d: "m21 21-4.3-4.3" }]
	],
	"search-x": [
		["path", { d: "m13.5 8.5-5 5" }],
		["path", { d: "m8.5 8.5 5 5" }],
		["circle", {
			cx: "11",
			cy: "11",
			r: "8"
		}],
		["path", { d: "m21 21-4.3-4.3" }]
	],
	server: [
		["rect", {
			x: "3",
			y: "4",
			width: "18",
			height: "6",
			rx: "2"
		}],
		["rect", {
			x: "3",
			y: "14",
			width: "18",
			height: "6",
			rx: "2"
		}],
		["path", { d: "M7 7h.01M7 17h.01" }]
	],
	settings: [["path", { d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.09a2 2 0 0 1-1-1.74v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" }], ["circle", {
		cx: "12",
		cy: "12",
		r: "3"
	}]],
	"settings-2": [
		["path", { d: "M20 7h-9M14 17H5" }],
		["circle", {
			cx: "17",
			cy: "17",
			r: "3"
		}],
		["circle", {
			cx: "7",
			cy: "7",
			r: "3"
		}]
	],
	"shield-alert": [["path", { d: "M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3z" }], ["path", { d: "M12 8v4M12 16h.01" }]],
	"shield-check": [["path", { d: "M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3z" }], ["path", { d: "m9 12 2 2 4-4" }]],
	siren: [
		["path", { d: "M7 18v-6a5 5 0 1 1 10 0v6" }],
		["path", { d: "M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z" }],
		["path", { d: "M21 12h1" }],
		["path", { d: "M18.5 4.5 18 5" }],
		["path", { d: "M2 12h1" }],
		["path", { d: "M12 2v1" }],
		["path", { d: "m4.929 4.929.707.707" }],
		["path", { d: "M12 12v6" }]
	],
	"sliders-horizontal": [
		["path", { d: "M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3" }],
		["circle", {
			cx: "12",
			cy: "4",
			r: "2"
		}],
		["circle", {
			cx: "10",
			cy: "12",
			r: "2"
		}],
		["circle", {
			cx: "14",
			cy: "20",
			r: "2"
		}]
	],
	smartphone: [["rect", {
		width: "14",
		height: "20",
		x: "5",
		y: "2",
		rx: "2",
		ry: "2"
	}], ["path", { d: "M12 18h.01" }]],
	"square-pen": [["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }], ["path", { d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" }]],
	store: [["path", { d: "M3 9l2-6h14l2 6M5 13v8h14v-8M9 21v-6h6v6" }], ["path", { d: "M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" }]],
	sun: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "4"
		}],
		["path", { d: "M12 2v2" }],
		["path", { d: "M12 20v2" }],
		["path", { d: "m4.93 4.93 1.41 1.41" }],
		["path", { d: "m17.66 17.66 1.41 1.41" }],
		["path", { d: "M2 12h2" }],
		["path", { d: "M20 12h2" }],
		["path", { d: "m6.34 17.66-1.41 1.41" }],
		["path", { d: "m19.07 4.93-1.41 1.41" }]
	],
	tag: [["path", { d: "M20 12 12 20 4 12V4h8z" }], ["circle", {
		cx: "9",
		cy: "9",
		r: "1"
	}]],
	terminal: [["path", { d: "M12 19h8" }], ["path", { d: "m4 17 6-6-6-6" }]],
	"trash-2": [
		["path", { d: "M10 11v6" }],
		["path", { d: "M14 11v6" }],
		["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }],
		["path", { d: "M3 6h18" }],
		["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" }]
	],
	"tree-branch": [["path", { d: "M5 2v10a7 7 0 0 0 7 7h8" }]],
	"triangle-alert": [
		["path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" }],
		["path", { d: "M12 9v4" }],
		["path", { d: "M12 17h.01" }]
	],
	upload: [
		["path", { d: "M12 3v12" }],
		["path", { d: "m17 8-5-5-5 5" }],
		["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }]
	],
	user: [["circle", {
		cx: "12",
		cy: "8",
		r: "4"
	}], ["path", { d: "M4 21a8 8 0 0 1 16 0" }]],
	"user-plus": [
		["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }],
		["circle", {
			cx: "9",
			cy: "7",
			r: "4"
		}],
		["line", {
			x1: "19",
			x2: "19",
			y1: "8",
			y2: "14"
		}],
		["line", {
			x1: "22",
			x2: "16",
			y1: "11",
			y2: "11"
		}]
	],
	"user-round": [["circle", {
		cx: "12",
		cy: "8",
		r: "5"
	}], ["path", { d: "M20 21a8 8 0 0 0-16 0" }]],
	users: [
		["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }],
		["circle", {
			cx: "9",
			cy: "7",
			r: "4"
		}],
		["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" }]
	],
	"users-round": [
		["path", { d: "M18 21a8 8 0 0 0-16 0" }],
		["circle", {
			cx: "10",
			cy: "8",
			r: "5"
		}],
		["path", { d: "M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" }]
	],
	"wallet-cards": [["rect", {
		x: "2",
		y: "5",
		width: "20",
		height: "14",
		rx: "2"
	}], ["path", { d: "M16 13h4M2 10h20" }]],
	webhook: [
		["path", { d: "M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" }],
		["path", { d: "m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" }],
		["path", { d: "m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8" }]
	],
	x: [["path", { d: "M18 6 6 18" }], ["path", { d: "m6 6 12 12" }]],
	...oe
}, se = Object.keys(z), ce = [
	"aria-hidden",
	"aria-label",
	"role",
	"stroke",
	"stroke-width"
], B = /* @__PURE__ */ d({
	inheritAttrs: !1,
	name: "MmIcon",
	__name: "Icon",
	props: {
		color: { default: void 0 },
		label: { default: void 0 },
		name: { default: void 0 },
		size: { default: 16 },
		spin: {
			type: Boolean,
			default: !1
		},
		strokeWidth: { default: 1.8 }
	},
	setup(t) {
		let n = t, i = r(() => typeof n.size == "number" ? `${n.size}px` : n.size), a = r(() => n.name ? z[n.name] : []);
		return (n, r) => (b(), s("svg", h(n.$attrs, {
			class: ["mm-icon", { "is-spinning": t.spin }],
			"data-mm-component": "icon",
			fill: "none",
			focusable: "false",
			"aria-hidden": t.label ? void 0 : "true",
			"aria-label": t.label,
			role: t.label ? "img" : void 0,
			stroke: t.color || "currentColor",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			"stroke-width": t.strokeWidth,
			style: {
				color: t.color,
				height: i.value,
				width: i.value
			},
			viewBox: "0 0 24 24"
		}), [C(n.$slots, "default", {}, () => [(b(!0), s(e, null, S(a.value, (t, n) => (b(), s(e, { key: `${t[0]}-${n}` }, [t[0] === "circle" ? (b(), s("circle", h({
			key: 0,
			ref_for: !0
		}, t[1]), null, 16)) : t[0] === "ellipse" ? (b(), s("ellipse", h({
			key: 1,
			ref_for: !0
		}, t[1]), null, 16)) : t[0] === "line" ? (b(), s("line", h({
			key: 2,
			ref_for: !0
		}, t[1]), null, 16)) : t[0] === "path" ? (b(), s("path", h({
			key: 3,
			ref_for: !0
		}, t[1]), null, 16)) : t[0] === "polygon" ? (b(), s("polygon", h({
			key: 4,
			ref_for: !0
		}, t[1]), null, 16)) : t[0] === "polyline" ? (b(), s("polyline", h({
			key: 5,
			ref_for: !0
		}, t[1]), null, 16)) : t[0] === "rect" ? (b(), s("rect", h({
			key: 6,
			ref_for: !0
		}, t[1]), null, 16)) : o("", !0)], 64))), 128))])], 16, ce));
	}
}), le = ["aria-label"], ue = { class: "mm-loading__indicator" }, de = {
	key: 0,
	class: "mm-loading__text"
}, fe = /* @__PURE__ */ d({
	name: "MmLoading",
	__name: "Loading",
	props: {
		backdrop: {
			type: Boolean,
			default: !0
		},
		fullscreen: {
			type: Boolean,
			default: !1
		},
		size: { default: "md" },
		text: {},
		visible: {
			type: Boolean,
			default: !0
		}
	},
	setup(e) {
		let n = e, { messages: i } = R(), l = r(() => n.text ?? i.value.common.loading);
		return (n, r) => (b(), a(t, {
			to: "body",
			disabled: !e.fullscreen
		}, [e.visible ? (b(), s("div", {
			key: 0,
			class: _(["mm-loading", [`mm-loading--${e.size}`, {
				"has-backdrop": e.backdrop,
				"is-fullscreen": e.fullscreen
			}]]),
			"data-mm-component": "loading",
			role: "status",
			"aria-live": "polite",
			"aria-label": l.value || D(i).common.loading
		}, [c("div", ue, [C(n.$slots, "icon", {}, () => [u(D(B), {
			name: "loading",
			spin: ""
		})]), l.value ? (b(), s("span", de, w(l.value), 1)) : o("", !0)])], 10, le)) : o("", !0)], 8, ["disabled"]));
	}
}), V = Symbol("mm-form"), H = Symbol("mm-form-item");
function pe(e, t) {
	return t ? t.replace(/\[(\w+)\]/g, ".$1").split(".").filter(Boolean).reduce((e, t) => {
		if (!(typeof e != "object" || !e)) return e[t];
	}, e) : e;
}
function me(e, t, n) {
	let r = t.replace(/\[(\w+)\]/g, ".$1").split(".").filter(Boolean);
	if (!r.length) return;
	let i = e;
	for (let e of r.slice(0, -1)) {
		let t = i[e];
		(typeof t != "object" || !t) && (i[e] = {}), i = i[e];
	}
	i[r.at(-1)] = n;
}
function he(e) {
	if (e == null) return e;
	let t = typeof e == "object" ? T(e) : e;
	if (typeof structuredClone == "function") try {
		return structuredClone(t);
	} catch {}
	return JSON.parse(JSON.stringify(e));
}
//#endregion
//#region src/composables/use-id.ts
function U(e = "mm") {
	return `${e}-${O()}`;
}
//#endregion
//#region src/composables/use-form-field.ts
function W(e = {}) {
	let t = p(V, null), n = p(H, null), i = U("mm-field"), a = r(() => E(e.id) || n?.inputId || i), o = r(() => !!(E(e.disabled) || t?.disabled.value)), s = r(() => E(e.size) || t?.size.value || "md"), c = r(() => E(e.status) || (n?.validateState.value === "error" ? "error" : void 0));
	return {
		describedBy: r(() => n?.validateMessage.value ? n.errorId : void 0),
		disabled: o,
		form: t,
		formItem: n,
		id: a,
		labelledBy: r(() => n ? n.labelId : void 0),
		onBlur: () => n?.validate("blur"),
		onChange: () => n?.validate("change"),
		size: s,
		status: c
	};
}
//#endregion
//#region src/components/input/Input.vue?vue&type=script&setup=true&lang.ts
var ge = {
	key: 0,
	class: "mm-input__prepend"
}, _e = { class: "mm-input__control" }, ve = {
	key: 0,
	class: "mm-input__prefix"
}, ye = [
	"id",
	"value",
	"type",
	"name",
	"autocomplete",
	"placeholder",
	"maxlength",
	"minlength",
	"disabled",
	"readonly",
	"aria-describedby",
	"aria-invalid"
], be = {
	key: 1,
	class: "mm-input__suffix"
}, xe = {
	key: 2,
	class: "mm-input__actions"
}, Se = ["aria-label"], Ce = [
	"aria-label",
	"aria-pressed",
	"disabled"
], we = {
	key: 2,
	class: "mm-input__count",
	"aria-live": "polite"
}, Te = {
	key: 1,
	class: "mm-input__append"
}, Ee = /* @__PURE__ */ d({
	inheritAttrs: !1,
	name: "MmInput",
	__name: "Input",
	props: {
		autocomplete: { default: void 0 },
		clearable: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		id: {},
		maxlength: { default: void 0 },
		minlength: { default: void 0 },
		modelValue: { default: "" },
		name: {},
		placeholder: {},
		readonly: {
			type: Boolean,
			default: !1
		},
		showCount: {
			type: Boolean,
			default: !1
		},
		showPassword: {
			type: Boolean,
			default: !1
		},
		size: { default: void 0 },
		status: { default: void 0 },
		type: { default: "text" }
	},
	emits: [
		"blur",
		"change",
		"clear",
		"focus",
		"input",
		"update:modelValue"
	],
	setup(t, { expose: n, emit: i }) {
		let a = t, u = i, { messages: d } = R(), f = te(), p = x(), m = x(!1), g = x(!1), v = W({
			disabled: () => a.disabled,
			id: () => a.id,
			size: () => a.size,
			status: () => a.status
		}), y = r(() => a.modelValue == null ? "" : String(a.modelValue)), ee = r(() => a.showPassword && a.type === "password" && m.value ? "text" : a.type), S = r(() => a.clearable && y.value.length > 0 && !v.disabled.value && !a.readonly), T = r(() => S.value || a.showPassword || a.showCount), E = r(() => [v.describedBy.value, f["aria-describedby"]].filter((e) => typeof e == "string" && e.length > 0).join(" ") || void 0);
		function O(e) {
			g.value || (u("update:modelValue", e.target.value), u("input", e), v.onChange());
		}
		function k(e) {
			g.value = !1, O(e);
		}
		function A(e) {
			u("blur", e), v.onBlur();
		}
		function j(e) {
			u("change", e);
		}
		function M() {
			u("update:modelValue", ""), u("clear"), v.onChange(), p.value?.focus();
		}
		return n({
			blur: () => p.value?.blur(),
			focus: () => p.value?.focus(),
			get input() {
				return p.value;
			},
			select: () => p.value?.select()
		}), (n, r) => (b(), s("span", {
			class: _(["mm-input", [
				`mm-input--${D(v).size.value}`,
				D(v).status.value && `is-${D(v).status.value}`,
				{
					"is-disabled": D(v).disabled.value,
					"is-readonly": t.readonly,
					"is-focused-content": T.value
				}
			]]),
			"data-mm-component": "input"
		}, [
			n.$slots.prepend ? (b(), s("span", ge, [C(n.$slots, "prepend")])) : o("", !0),
			c("span", _e, [
				n.$slots.prefix ? (b(), s("span", ve, [C(n.$slots, "prefix")])) : o("", !0),
				c("input", h(D(f), {
					id: D(v).id.value,
					ref_key: "inputRef",
					ref: p,
					class: "mm-input__native",
					value: y.value,
					type: ee.value,
					name: t.name,
					autocomplete: t.autocomplete,
					placeholder: t.placeholder,
					maxlength: t.maxlength,
					minlength: t.minlength,
					disabled: D(v).disabled.value,
					readonly: t.readonly,
					"aria-describedby": E.value,
					"aria-invalid": D(v).status.value === "error" ? "true" : void 0,
					onInput: O,
					onChange: j,
					onFocus: r[0] ||= (e) => u("focus", e),
					onBlur: A,
					onCompositionstart: r[1] ||= (e) => g.value = !0,
					onCompositionend: k
				}), null, 16, ye),
				n.$slots.suffix ? (b(), s("span", be, [C(n.$slots, "suffix")])) : o("", !0),
				T.value ? (b(), s("span", xe, [
					S.value ? (b(), s("button", {
						key: 0,
						class: "mm-input__action mm-input__clear",
						type: "button",
						"aria-label": D(d).input.clear,
						onClick: M
					}, "×", 8, Se)) : o("", !0),
					t.showPassword ? (b(), s("button", {
						key: 1,
						class: "mm-input__action mm-input__password",
						type: "button",
						"aria-label": m.value ? D(d).input.hidePassword : D(d).input.showPassword,
						"aria-pressed": m.value,
						disabled: D(v).disabled.value,
						onClick: r[2] ||= (e) => m.value = !m.value
					}, w(m.value ? "◉" : "◎"), 9, Ce)) : o("", !0),
					t.showCount ? (b(), s("span", we, [l(w(y.value.length), 1), t.maxlength ? (b(), s(e, { key: 0 }, [l(" / " + w(t.maxlength), 1)], 64)) : o("", !0)])) : o("", !0)
				])) : o("", !0)
			]),
			n.$slots.append ? (b(), s("span", Te, [C(n.$slots, "append")])) : o("", !0)
		], 2));
	}
}), De = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, G = {
	success: "M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m-55.808 536.384-99.52-99.584a38.4 38.4 0 1 0-54.336 54.336l126.72 126.72a38.272 38.272 0 0 0 54.336 0l262.4-262.464a38.4 38.4 0 1 0-54.272-54.336z",
	info: "M512 64a448 448 0 1 1 0 896.064A448 448 0 0 1 512 64m67.2 275.072c33.28 0 60.288-23.104 60.288-57.344s-27.072-57.344-60.288-57.344c-33.28 0-60.16 23.104-60.16 57.344s26.88 57.344 60.16 57.344M590.912 699.2c0-6.848 2.368-24.64 1.024-34.752l-52.608 60.544c-10.88 11.456-24.512 19.392-30.912 17.28a12.992 12.992 0 0 1-8.256-14.72l87.68-276.992c7.168-35.136-12.544-67.2-54.336-71.296-44.096 0-108.992 44.736-148.48 101.504 0 6.784-1.28 23.68.064 33.792l52.544-60.608c10.88-11.328 23.552-19.328 29.952-17.152a12.8 12.8 0 0 1 7.808 16.128L388.48 728.576c-10.048 32.256 8.96 63.872 55.04 71.04 67.84 0 107.904-43.648 147.456-100.416z",
	warning: "M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m0 192a58.432 58.432 0 0 0-58.24 63.744l23.36 256.384a35.072 35.072 0 0 0 69.76 0l23.296-256.384A58.432 58.432 0 0 0 512 256m0 512a51.2 51.2 0 1 0 0-102.4 51.2 51.2 0 0 0 0 102.4",
	error: "M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m0 393.664L407.936 353.6a38.4 38.4 0 1 0-54.336 54.336L457.664 512 353.6 616.064a38.4 38.4 0 1 0 54.336 54.336L512 566.336 616.064 670.4a38.4 38.4 0 1 0 54.336-54.336L566.336 512 670.4 407.936a38.4 38.4 0 1 0-54.336-54.336z",
	close: "M764.288 214.592 512 466.88 259.712 214.592a31.936 31.936 0 0 0-45.12 45.12L466.752 512 214.528 764.224a31.936 31.936 0 1 0 45.12 45.184L512 557.184l252.288 252.288a31.936 31.936 0 0 0 45.12-45.12L557.12 512.064l252.288-252.352a31.936 31.936 0 1 0-45.12-45.184z"
}, Oe = ["role", "aria-live"], ke = {
	key: 0,
	class: "mm-message__icon",
	viewBox: "0 0 1024 1024",
	"aria-hidden": "true"
}, Ae = ["d"], je = { class: "mm-message__content" }, Me = ["aria-label"], Ne = {
	width: "16",
	height: "16",
	viewBox: "0 0 1024 1024",
	"aria-hidden": "true"
}, Pe = ["d"], K = /* @__PURE__ */ d({
	name: "MmMessage",
	__name: "Message",
	props: {
		closable: {
			type: Boolean,
			default: !1
		},
		duration: { default: 3e3 },
		message: {},
		showIcon: {
			type: Boolean,
			default: !0
		},
		type: { default: "info" }
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, i = t, { messages: a } = R(), u, d = !1, f = r(() => n.type === "error" || n.type === "warning"), p = r(() => G[n.type === "primary" ? "success" : n.type]);
		function m() {
			u && clearTimeout(u), u = void 0;
		}
		function h() {
			d || (d = !0, m(), i("close"));
		}
		function g() {
			m(), !d && n.duration > 0 && (u = setTimeout(h, n.duration));
		}
		return y(g), v(m), (t, n) => (b(), s("div", {
			class: _(["mm-message", `mm-message--${e.type}`]),
			"data-mm-component": "message",
			role: f.value ? "alert" : "status",
			"aria-live": f.value ? "assertive" : "polite",
			onMouseenter: m,
			onMouseleave: g
		}, [
			e.showIcon ? (b(), s("svg", ke, [c("path", {
				fill: "currentColor",
				d: p.value
			}, null, 8, Ae)])) : o("", !0),
			c("div", je, [C(t.$slots, "default", {}, () => [l(w(e.message), 1)])]),
			e.closable ? (b(), s("button", {
				key: 1,
				class: "mm-message__close",
				type: "button",
				"aria-label": D(a).message.close,
				onClick: h
			}, [(b(), s("svg", Ne, [c("path", {
				fill: "currentColor",
				d: D(G).close
			}, null, 8, Pe)]))], 8, Me)) : o("", !0)
		], 42, Oe));
	}
}), q = ee([]), J, Y, Fe = 0;
function Ie(e, t) {
	let n = typeof e == "string" ? { message: e } : e;
	return {
		...n,
		closable: n.closable ?? !0,
		type: t ?? n.type
	};
}
function X() {
	q.length || Y?.querySelector(".mm-message") || (J?.unmount(), Y?.remove(), J = void 0, Y = void 0);
}
function Z(e) {
	let t = q.findIndex((t) => t.id === e);
	t < 0 || (q.splice(t, 1), q.length || g(X));
}
function Le() {
	if (J) return !0;
	if (typeof document > "u" || !document.body) return !1;
	let e = document.createElement("div");
	e.dataset.mmMessageHost = "", document.body.append(e);
	let t = L(), r = d({
		name: "MmMessageServiceHost",
		setup: () => () => f(n, {
			tag: "div",
			name: "mm-message-fade",
			onBeforeLeave(e) {
				let t = e;
				t.style.top = `${t.offsetTop}px`;
			},
			onAfterLeave: X,
			"aria-label": t.messages.value.message.notifications,
			class: "mm-message-stack"
		}, () => q.map((e) => f(K, {
			...e,
			key: e.id,
			onClose: () => Z(e.id)
		})))
	});
	return Y = e, J = i(r), J.provide(N, t), J.mount(e), !0;
}
function Q(e, t) {
	let n = `mm-message-${++Fe}`, r = !1;
	return Le() && q.push({
		...Ie(e, t),
		id: n
	}), {
		close: () => {
			r || (r = !0, Z(n));
		},
		id: n
	};
}
var $ = ((e) => Q(e));
$.info = (e) => Q(e, "info"), $.primary = (e) => Q(e, "primary"), $.success = (e) => Q(e, "success"), $.warning = (e) => Q(e, "warning"), $.error = (e) => Q(e, "error"), $.closeAll = () => {
	q.splice(0), g(X);
};
var Re = $, ze = ["role", "aria-live"], Be = { class: "mm-alert__content" }, Ve = {
	key: 0,
	class: "mm-alert__title"
}, He = {
	key: 1,
	class: "mm-alert__description"
}, Ue = {
	key: 1,
	class: "mm-alert__action"
}, We = ["aria-label"], Ge = /* @__PURE__ */ d({
	name: "MmAlert",
	__name: "Alert",
	props: {
		banner: {
			type: Boolean,
			default: !1
		},
		center: {
			type: Boolean,
			default: !1
		},
		closable: {
			type: Boolean,
			default: !1
		},
		description: { default: void 0 },
		showIcon: {
			type: Boolean,
			default: !0
		},
		title: { default: void 0 },
		type: { default: "info" }
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, i = t, { messages: d } = R(), f = x(!0), p = r(() => n.type === "success" ? "check" : n.type === "info" ? "info" : "alert"), m = r(() => n.type === "warning" || n.type === "error");
		k(() => [
			n.type,
			n.title,
			n.description,
			n.closable
		], () => {
			f.value = !0;
		});
		function h() {
			f.value && (f.value = !1, i("close"));
		}
		return (t, n) => f.value ? (b(), s("div", {
			key: 0,
			class: _(["mm-alert", [`mm-alert--${e.type}`, {
				"is-banner": e.banner,
				"is-center": e.center,
				"has-action": t.$slots.action,
				"has-detail": (e.title || t.$slots.title) && (e.description || t.$slots.default)
			}]]),
			"data-mm-component": "alert",
			role: m.value ? "alert" : "status",
			"aria-live": m.value ? "assertive" : "polite"
		}, [
			e.showIcon ? (b(), a(D(B), {
				key: 0,
				class: "mm-alert__icon",
				name: p.value,
				size: 18
			}, null, 8, ["name"])) : o("", !0),
			c("div", Be, [e.title || t.$slots.title ? (b(), s("strong", Ve, [C(t.$slots, "title", {}, () => [l(w(e.title), 1)])])) : o("", !0), e.description || t.$slots.default ? (b(), s("div", He, [C(t.$slots, "default", {}, () => [l(w(e.description), 1)])])) : o("", !0)]),
			t.$slots.action ? (b(), s("div", Ue, [C(t.$slots, "action")])) : o("", !0),
			e.closable ? (b(), s("button", {
				key: 2,
				class: "mm-alert__close",
				type: "button",
				"aria-label": D(d).alert.close,
				onClick: h
			}, [u(D(B), {
				name: "close",
				size: 14
			})], 8, We)) : o("", !0)
		], 10, ze)) : o("", !0);
	}
});
//#endregion
export { A as S, L as _, Ee as a, R as b, he as c, pe as d, me as f, P as g, se as h, De as i, V as l, B as m, Re as n, W as o, fe as p, K as r, U as s, Ge as t, H as u, N as v, j as x, ne as y };

//# sourceMappingURL=Alert-DuXqfNf-.js.map