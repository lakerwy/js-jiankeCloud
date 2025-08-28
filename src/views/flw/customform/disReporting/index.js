export const indexDetailOption = {
	bigTitle: '购销合同审批单',
	formJson: [
		{ label: '本次操作类型', type: 'group' },
		{ label: '申请人单位', prop: 'htActionType' },
		{ label: '申请人', prop: 'actionOwner' },
		{ label: '基本信息', type: 'group' },
		{ label: '合同名称', prop: 'contractName' },
		{ label: '甲方名称', prop: 'partyA' },
		{ label: '乙方名称', prop: 'partyB' },
		{ label: '合同金额', prop: 'amount' },
		{ label: '附件', prop: 'attachments', type: 'upload' },
		{ label: '用印信息', type: 'group' },
		{ label: '责任部门', prop: 'companyOrDepartment' },
		{ label: '责任人', prop: 'owner' },
		{ label: '用印日期', prop: 'printDate' },
		{ label: '大区经理', prop: 'regionalManager' },
		{ label: '用印份数', prop: 'printNum' },
		{ label: '印章类别', prop: 'printType' },
		{ label: '印章主体', prop: 'printMain' },
		{ label: '用印原因和要求', prop: 'printAsk' },
		{ label: '物流信息', type: 'group' },
		{ label: '代发快递', prop: 'logisticsType' },
		{ label: '寄件人信息', prop: 'senderInfo' },
		{ label: '收件人信息', prop: 'recipientInfo' }
	]
}
