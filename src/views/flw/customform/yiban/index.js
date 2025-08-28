export const indexProjectPrint = {
	bigTitle: '一般事项（项目）用印',
	formJson: [
		// { label: '本次操作类型', type: 'group' },
		// { label: '类型', prop: 'thirdObjType' },
		{ label: '基本信息', type: 'group' },
		{ label: '数据类型', prop: 'dataType' },
		{ label: '用印部门', prop: 'dept' },
		{ label: '用印人', prop: 'yyUser' },
		{ label: '用印日期', prop: 'yyDate' },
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
export const indexNonprojectPrint = {
	bigTitle: '一般（非项目）用印',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '用印部门', prop: 'dept' },
		{ label: '用印人', prop: 'yyUser' },
		{ label: '用印日期', prop: 'yyDate' },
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

// 公文用印
export const indexDocument = {
	bigTitle: '公文用印',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '用印部门', prop: 'dept' },
		{ label: '用印人', prop: 'yyUser' },
		{ label: '用印日期', prop: 'yyDate' },
		{ label: '用印份数', prop: 'printNum' },
		{ label: '印章类别', prop: 'printType' },
		{ label: '印章主体', prop: 'printMain' },
		{ label: '用印事由', prop: 'approvalItem' },
		{ label: '公文主题', prop: 'approvalContent' },
		{ label: '用印要求', prop: 'approvalDemand' },
		{ label: '备注', prop: 'memo' },
		{ label: '附件', prop: 'yyAttaches', type: 'upload' },
		{ label: '物流信息', type: 'group' },
		{ label: '代发快递', prop: 'logisticsType' },
		{ label: '寄件人信息', prop: 'senderInfo' },
		{ label: '收件人信息', prop: 'recipientInfo' }
	]
}
