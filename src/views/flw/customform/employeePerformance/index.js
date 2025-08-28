import { ElMessageBox } from 'element-plus'

export function setCheckAgain() {
	return new Promise((resolve, reject) => {
		ElMessageBox.alert(
			`请您仔细核查表单中的<span class="text-[red]">审批人 或 填写信息</span>是否准确、漏填！核查无误后再确认审批`,
			'确定审批',
			{
				confirmButtonText: '再次检查',
				dangerouslyUseHTMLString: true,
				customStyle: {
					'--el-messagebox-width': '404px'
				}
			}
		)
			.then(() => {
				resolve()
			})
			.catch((error) => {})
	})
}

export const indexEmployeeObjective = {
	bigTitle: '员工季度目标填报',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '考核人', prop: 'userName' },
		{ label: '部门', prop: 'firstOrgName' },
		{ label: '职位', prop: 'positionName' },
		{ label: '入职日期', prop: 'entryDate' },
		{ label: '年度', prop: 'year' },
		{ label: '季度', prop: 'seasonLable' },
		{
			label: '任务明细',
			prop: 'paramList',
			type: 'table',
			columns: [
				{ label: '关键工作事项', prop: 'title' },
				{ label: '目标', prop: 'goal' },
				{ label: '权重(%)', prop: 'rate' }
			]
		}
	]
}
// export const indexEmployeeScore = {
//     bigTitle: '员工季度目标评分',
//     formJson: [
//         {label: '基本信息', type: 'group'},
//         {label: '关联目标', prop: 'season'},
//         {label: '考核人', prop: 'userName'},
//         {label: '部门', prop: 'orgName'},
//         {
//             label: '关键事项评估（80%）',
//             prop: 'paramList',
//             type: 'table',
//             columns: [
//                 {label: '关键工作事项', prop: 'title'},
//                 {label: '目标', prop: 'goal'},
//                 {label: '完成情况', prop: 'complete'},
//                 {label: '权重(%)', prop: 'rate'},
//                 {label: '自评(10)', prop: 'selfScore'},
//                 {label: '评分(10)', prop: 'score'}
//             ]
//         },
//         {
//             label: '综合能力评估（20%）',
//             prop: 'paramList',
//             type: 'table',
//             columns: [
//                 {label: '评价指标', prop: 'evaluating'},
//                 {label: '行为描述', prop: 'description'},
//                 {label: '权重(%)', prop: 'weight'},
//                 {label: '自评(10)', prop: 'self'},
//                 {label: '评分(10)', prop: 'score'}
//             ]
//         },
//         {label: '季度小结', type: 'group'},
//         {label: '总结', prop: 'memo'},
//         {label: '负责人审核', type: 'group'},
//         {label: '总分(100)', prop: 'empSeasonScore'},
//         {label: '评语', prop: 'leaderMemo'}
//     ]
// }
