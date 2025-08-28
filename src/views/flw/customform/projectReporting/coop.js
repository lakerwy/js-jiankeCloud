export const indexCoop = {
	bigTitle: '战略合作框架协议用印',
	formJson: [
		{ label: '本次操作类型', type: 'group' },
		{ label: '类型', prop: 'type' },
		{ label: '立项名称', prop: 'projectName' },
		{ label: '项目编号', prop: 'projectSn' },
		{ label: '合同编号', prop: 'contractNo' },
		{ label: '未立项原因', prop: 'noProjectReason' },

		{ label: '基本信息', type: 'group' },
		{ label: '用印单位', prop: 'yyDept' },
		{ label: '用印人', prop: 'yyUser' },
		{ label: '用印日期', prop: 'yyDate' },
		{ label: '用印份数', prop: 'yyNum' },
		{ label: '印章类别', prop: 'stampType' },
		{ label: '印章主体', prop: 'stampMain' },
		{ label: '协议名称', prop: 'protocolName' },
		{ label: '甲方', prop: 'counterparty' },
		{ label: '乙方', prop: 'secondparty' },
		{ label: '协议类型', prop: 'protocolType' },
		{ label: '合作有效期至', prop: 'coopInvalidDate' },
		{ label: '合作领域', prop: 'coopArea' },
		{ label: '用印要求', prop: 'yyRequire' },
		{ label: '备注', prop: 'memo' },
		{ label: '附件', prop: 'attach', type: 'upload' }
	]
}
