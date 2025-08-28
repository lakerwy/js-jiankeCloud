export const indexDetailOption = {
	bigTitle: '投标决策',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '申请部门', prop: 'applyDept' },
		{ label: '项目承接部门', prop: 'undertakeDept' },
		{ label: '项目概况', type: 'group' },
		{ label: '项目名称', prop: 'prjName' },
		{ label: '项目流水号', prop: 'prjSn' },
		{ label: '项目来源', prop: 'head' },
		{ label: '立项申请人', prop: 'prjApplyUser' },
		{ label: '项目承接类型', prop: 'contractType' },
		{ label: '分公司联系人', prop: 'contractor' },
		{ label: '经营费经手人', prop: 'expenseManager' },
		{ label: '项目管理模式', prop: 'manageType' },
		{ label: '承接业务类型', prop: 'businessType' },
		{ label: '责任上缴比例', prop: 'handRate' },
		{ label: '承接工作内容', prop: 'contractRange' },
		{ label: '招标控制价类型', prop: 'bidType' },
		{ label: '招标控制价数值', prop: 'bidPrice' },
		{ label: '投标保证金(元，含税)', prop: 'bidBond' },
		{ label: '履约保证金/担保类型', prop: 'suretyType' },
		{ label: '履约金额', prop: 'suretyAmount' },
		{ label: '开标日期(投标截止时间)', prop: 'bidDate' },
		{ label: '业绩/战略发展', prop: 'isTag' },
		{ label: '业绩/战略备注', prop: 'tag' },
		{ label: '附件', prop: 'attach', type: 'upload' },
		{
			label: '计划项目生产分工',
			prop: 'planDivideJson',
			type: 'table',
			columns: [
				{ label: '单位类型', prop: 'planUnit' },
				{ label: '承包类型', prop: 'planOwn' },
				{ label: '单位名称', prop: 'unitName' },
				{ label: '工作内容', prop: 'jobDescription' },
				{ label: '备注', prop: 'planMemo' }
			]
		},
		{
			label: '投标估算（明细）',
			prop: 'esDetailJson',
			type: 'table',
			columns: [
				{ label: '生产单位', prop: 'firstOrgName' },
				{ label: '计划报价(元，含税）', prop: 'quote' },
				{ label: '费用类型', prop: 'type' },
				{ label: '费用备注', prop: 'memo' },
				{ label: '费用金额(元，含税）', prop: 'cost' },
				{ label: '费用金额合计(元，含税）', prop: 'costSum' },
				{ label: '利润额(元，含税）', prop: 'profit' }
			]
		},
		{
			label: '标前风险识别',
			prop: 'riskJson',
			type: 'table',
			columns: [
				{ label: '风险分类', prop: 'riskType' },
				{ label: '风险项目', prop: 'riskItem' },
				{ label: '风险内容', prop: 'riskContent' },
				{ label: '风险对策', prop: 'riskSolution' },
				{ label: '风险级别', prop: 'riskLevel' },
				{ label: '备注', prop: 'planMemo' }
			]
		}
	]
}
