export const indexDetailOption = {
	bigTitle: '出图登记单',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '直接出图', prop: 'isPost' },
		{ label: '项目名称', prop: 'projectName' },
		{ label: '项目来源', prop: 'companyOrDepartment' },
		{ label: '设计阶段', prop: 'designStage' },
		{ label: '出图盖章时间', prop: 'sealDate' },
		{ label: '出图份数', prop: 'mapCopies' },
		{ label: '用印类型', prop: 'useType' },
		{ label: '印章名称', prop: 'sealName' },
		{ label: '是否留档', prop: 'isFile' },
		{ label: '审定图', prop: 'validatedAttachments', type: 'upload' },
		{ label: '物流信息', type: 'group' },
		{ label: '是否物流', prop: 'isLogistics' },
		{ label: '寄件人', prop: 'receiver' },
		{ label: '联系方式', prop: 'contact' },
		{ label: '物流单号', prop: 'logisticsNo' },
		{ label: '收件人信息', prop: 'receiveinformation' },
		{ label: '备注', prop: 'logisticsMemo' },
		{ label: '其他信息', type: 'group' },
		{ label: '用印审批单', prop: 'printApprovalAttachments', type: 'upload' },
		{ label: '图审合格证', prop: 'reviewQualifiedAttachments', type: 'upload' },
		{ label: '盖章样本', prop: 'stampAttachments', type: 'upload' },
		{ label: '备注信息', prop: 'note' }
	]
}
