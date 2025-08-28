// 公司设立/变更/注销
export const indexBid = {
	bigTitle: '投标费用审批',
	formJson: [
		{ label: '申请信息（A）', type: 'group' },

		{ label: '项目名称', prop: 'projectName' },
		{ label: '立项单据流水号', prop: 'projectSn' },
		{ label: '申请单位', prop: 'applyUnit' },
		{ label: '部门负责人', prop: 'manager' },
		{ label: '预计开票时间', prop: 'estimatedInvoiceDateTxt' },
		{ label: '资金支付类型', prop: 'paymentType' },
		{ label: '合作方负责人', prop: 'leader' },
		{ label: '部门', prop: 'dept' },
		{ label: '代收代付说明', prop: 'paymentDesc' },
		{ label: '保函费用说明', prop: 'guaranteeFeeDesc' },
		{ label: '分公司日常费用拨付流水号', prop: 'bidSN' },
		{ label: '附件', prop: 'attachments', type: 'upload' },

		{ label: '申请信息（B）', type: 'group' },
		{ label: '付款单位', prop: 'payDept' },
		{ label: '申请时间', prop: 'applyDate' },
		{ label: '流水号', prop: 'sn' },
		{ label: '收款单位名称', prop: 'payeeName' },
		{ label: '开户行', prop: 'bankName' },
		{ label: '收款账号', prop: 'payeeAccount' },
		{ label: '费用类型', prop: 'feeType' },
		{ label: '支付金额（元）', prop: 'payAmount' },
		{ label: '支付金额（大写）', prop: 'payAmountUp' },
		{ label: '转账备注', prop: 'paymentRemark' }
	]
}
