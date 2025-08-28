export const indexDetailOption = {
	bigTitle: '部门年度重点/专项工作登记审批单',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '部门名称', prop: 'orgName' },
		{ label: '部门负责人', prop: 'ower' },
		{
			label: '重点/专项工作任务',
			prop: 'flwParamList',
			type: 'table',
			columns: [
				{
					label: '任务标题',
					prop: 'taskName'
				},
				{
					label: '开始时间',
					prop: 'startDate'
				},
				{
					label: '结束时间',
					prop: 'endDate'
				},
				{
					label: '过程节点',
					prop: 'node'
				},
				{
					label: '标志性成果',
					prop: 'markResult'
				},
				{
					label: '权重比(%)',
					prop: 'rate'
				}
			]
		}
	]
}
export const indexPerformanceAppraisal = {
    bigTitle: '重点/专项工作任务绩效评估',
    formJson: [
        {label: '基本信息', type: 'group'},
        {label: '部门名称', prop: 'orgName'},
        {label: '部门负责人', prop: 'ower'},
        {label: '重点/专项工作任务', type: 'group'},
        {label: '专项工作任务', prop: 'taskName'},
        {label: '过程节点', prop: 'node'},
        {label: '标志性成果', prop: 'markResult'},
        {label: '预计开始时间', prop: 'startDate'},
        {label: '预计结束时间', prop: 'endDate'},
        {label: '完成情况', prop: 'memo'},
        {label: '成果附件', prop: 'attach',type: 'upload'},
        {label: '完成时间', prop: 'overTime'},
        {label: '领导审核', type: 'group'},
        {label: '领导评分', prop: 'boosScore'}
    ]
}
