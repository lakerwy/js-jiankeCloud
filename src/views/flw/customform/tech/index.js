// 产值划分
export const indexAllocationOption = {
	bigTitle: '生产院及子公司项目产值划分',
	formJson: [
		{ label: '主合同信息', type: 'group' },
		{ label: '主合同名称', prop: 'contractName' },
		{ label: '主合同编号', prop: 'contractNo' },
		{ label: '建科所占金额（元）', prop: 'contractAmount' },
		{ label: '行业分类', prop: 'industryClassification' },
		{ label: '项目类型', prop: 'projectType' },
		{ label: '备注', prop: 'memo' },

		{
			label: '建科所占金额 - 产值划分',
			prop: 'prjValueAllocationItemList',
			type: 'table',
			columns: [
				{ label: '单位类型', prop: 'unitType' },
				{ label: '单位名称', prop: 'unitName' },
				{ label: '负责人', prop: 'leader' },
				{ label: '产值划分比例（%）', prop: 'allocationRate' },
				{ label: '产值划分金额（元）', prop: 'allocationAmount' },
				{ label: '费用类型', prop: 'feeType' },
				{ label: '费用比例（%）', prop: 'feeRate' },
				{ label: '费用金额（元）', prop: 'feeAmount' },
				{ label: '备注', prop: 'memo' }
			]
		}
	]
}
