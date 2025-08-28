export const basicOption = [
	{ label: '分公司名称', prop: 'branchName' },
	{ label: '付款银行名称', prop: 'bankName' },
	{ label: '银行账户余额', prop: 'accountBalance' },
	{ label: '审核人', prop: 'auditor' }
]
export const payInfoOption = [
	// { label: '合同名称', prop: 'projectName' },
	{ label: '款项性质', prop: 'paymentType' },
	{ label: '具体内容', prop: 'paymentDetail' },
	{ label: '收款单位', prop: 'unitName' },
	{ label: '付款金额', prop: 'paymentAmount' },
	{ label: '原始附件', prop: 'attach' }
]
export const auditOption = [
	{ label: '合同名称', prop: 'projectName' },
	{ label: '款项性质', prop: 'paymentType' },
	{ label: '具体内容', prop: 'paymentDetail' },
	{ label: '收款单位', prop: 'unitName' },
	{ label: '付款金额', prop: 'paymentAmount' },
	{ label: '原始附件', prop: 'attach' },
	{ label: '审定付款金额', prop: 'approvedAmount' }
]
export const indexDetailOption = {
	bigTitle: '分公司日常费用拨付',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '分公司名称', prop: 'branchName' },
		{ label: '发起人', prop: 'operator' },
		{ label: '日期', prop: 'paymentDate' },
		{ label: '付款银行名称', prop: 'bankName' },
		{ label: '银行账号', prop: 'bankAccount' },
		{ label: '银行账户余额', prop: 'accountBalance' },
		{ label: '付款信息', type: 'group' },
		{
			prop: 'paymentInfoList',
			type: 'formJson',
			formJson: [
				{ label: '合同名称', prop: 'projectName' },
				{ label: '合同编号', prop: 'contractNo' },
				{ label: '合同金额', prop: 'contractAmount' },
				{ label: '合同甲方', prop: 'counterparty' },
				{ label: '盖章日期', prop: 'sealDate' },
				{ label: '款项性质', prop: 'paymentType' },
				{ label: '具体内容', prop: 'paymentDetail' },
				{ label: '收款单位', prop: 'unitName' },
				{ label: '付款金额', prop: 'paymentAmount' },
				{ label: '原始附件', prop: 'attach', type: 'upload' },
				{ label: '备注', prop: 'memo' }
			]
		},
		{
			label: '审核情况',
			prop: 'paymentInfoList',
			type: 'table',
			columns: [
				{ label: '收款单位', prop: 'unitName' },
				{ label: '款项性质', prop: 'paymentType' },
				{ label: '具体内容', prop: 'paymentDetail' },
				{ label: '计划付款金额', prop: 'paymentAmount' },
				{ label: '审定付款金额', prop: 'approvedAmount' }
			]
		},
		{ label: '出纳登记', type: 'group' },
		{ label: '分公司名称', prop: 'branchName' },
		{ label: '付款银行名称', prop: 'bankName' },
		{ label: '银行账号', prop: 'bankAccount' },
		{ label: '付款日期', prop: 'paymentDate' },
		{ label: '账号余额', prop: 'realBalance' }
	]
}
