export const indexRequirementInitiation = {
	bigTitle: '需求发起',
	formJson: [
		{ label: '本次申请类型', type: 'group' },
		{ label: '申请人单位', prop: 'applyUnit' },
		{ label: '申请人部门', prop: 'applyDept' },
		{ label: '申请人姓名', prop: 'actionUser' },
		{ label: '需求基本信息', type: 'group' },
		{ label: '需求标题', prop: 'applyName' },
		{ label: '需求描述', prop: 'applyDesc' },
		{ label: '需求附件', prop: 'applyAttach', type: 'upload' },
		{
			label: '需求拆解',
			prop: 'formItemList',
			type: 'table',
			columns: [
				{
					label: '功能点',
					prop: 'point'
				},
				{
					label: '功能描述',
					prop: 'pointDesc'
				},
				{
					label: '原型图',
					prop: 'attach',
					type: 'upload'
				}
			]
		},
		{ label: '难度/耗时预估', type: 'group' },
		{ label: '研发人数', prop: 'uiNum' },
		// { label: '需求难度', prop: 'developType' },
		// { label: '预计开始时间', prop: 'estimatedStartTime' },
		{ label: '预计天数', prop: 'daysNum' },
		// { label: '预计工时', prop: 'hourNum' },
		// { label: '第三方服务', prop: 'isNeedThird' },
		{ label: '备注', prop: 'memo' }
	]
}
export const indexRequirementCheck = {
	bigTitle: '需求验收',
	formJson: [
		{ label: '需求基本信息', type: 'group' },
		{ label: '关联需求单', prop: 'relatedName' },
		{ label: '需求结算', type: 'group' },
		{ label: '需求结算类型', prop: 'settlementType' },
		{ label: '需求情况说明', prop: 'situationDesc' },
		{ label: '需求证明附件', prop: 'proofAttach', type: 'upload' }
	]
}
