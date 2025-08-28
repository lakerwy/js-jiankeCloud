// 分包合同结算审批
export const indexSettle = {
	bigTitle: '分包合同结算审批',
	formJson: [
		{ label: '主合同信息', type: 'group' },
		{ label: '主合同名称', prop: 'mainContractName' },
		{ label: '主合同编号', prop: 'contractNo' },
		{ label: '建科所占金额', prop: 'contractAmount' },
		{ label: '行业分类', prop: 'industryClassification' },
		{ label: '项目类型', prop: 'projectType' },
		{ label: '备注', prop: 'note' },
		{
			label: '项目前期拨付情况',
			prop: 'allotmentHisJson',
			type: 'table',
			columns: [
				{ label: '分包合同编号', prop: 'subcontractNo' },
				{ label: '分包合同金额', prop: 'subcontractAmount' },
				{ label: '付款日期', prop: 'paymentDate' },
				{ label: '拨付金额', prop: 'allotmentAmount' },
				{ label: '拨付流水号', prop: 'allotmentSn' },
				{ label: '拨付金额合计', prop: 'settlementAmountTotal' }
			]
		},
		{
			label: '本次申请结算分包合同',
			prop: 'subcontractSettlementItemList',
			type: 'table',
			columns: [
				{ label: '分包合同名称', prop: 'subcontractName' },
				{ label: '包合同乙方', prop: 'counterparty' },
				{ label: '分包合同金额', prop: 'subcontractAmount' },
				{ label: '结算金额（累计已拨付）', prop: 'settlementAmountTotal' },
				{ label: '结算时间', prop: 'settlementTime' },
				{ label: '结算说明', prop: 'settlementDesc' },

				{ label: '附件', prop: 'attachments', type: 'upload' }
			]
		}
	]
}
