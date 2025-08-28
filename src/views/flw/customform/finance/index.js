// 请款/结算用印
export const indexAsk = {
	bigTitle: '请款/结算用印',
	formJson: [
		{ label: '本次操作类型', type: 'group' },
		{ label: '类型', prop: 'thirdObjType' },
		{ label: '申请人', prop: 'yyUser' },

		{ label: '基本信息', type: 'group' },
		{ label: '用印部门', prop: 'dept' },
		{ label: '用印份数', prop: 'printNum' },
		{ label: '印章类别', prop: 'printType' },
		{ label: '印章主体', prop: 'printMain' },
		{ label: '用印事项', prop: 'approvalItem' },
		{ label: '内容摘要', prop: 'approvalContent' },
		{ label: '用印要求', prop: 'approvalDemand' },
		{ label: '备注', prop: 'memo' },
		{ label: '附件', prop: 'yyAttaches', type: 'upload' },

		{ label: '物流信息', type: 'group' },
		{ label: '代发快递', prop: 'logisticsType' },
		{ label: '寄件人信息', prop: 'senderInfo' },
		{ label: '收件人信息', prop: 'recipientInfo' }
	]
}

// 招待事项登记
export const indexFete = {
	bigTitle: '招待事项登记',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '填报部门', prop: 'deptName' },
		{ label: '招待日期', prop: 'hDateStr' },
		{ label: '招待方式', prop: 'type' },
		{ label: '招待事由', prop: 'descMemo' },
		{ label: '陪同人员', prop: 'joinJosn' },
		{ label: '总人数', prop: 'joinNum' }
	]
}
