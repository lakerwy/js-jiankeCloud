import tool from '@/utils/tool'

export const kpiList = [
	{
		assName: '新签合同（自拓）',
		assRule: '全年（1-12月）新签合同额（万元），以自然年度内子公司自拓的新签订合同额为准。',
		standard:
			'完成率计分法：得分=实际完成值/目标值*100*权重完成目标值，得100分，其余按完成率计分，最高120分封顶，最低0分。',
		fromDept: '人力行政中心'
	},
	{
		assName: '当年产值金额',
		assRule: '全年（1-12月）产值金额（万元），以当年产值金额为准。',
		standard:
			'完成率计分法：得分=实际完成值/目标值*100*权重完成目标值，得100分，其余按完成率计分，最高120分封顶，最低0分。',
		fromDept: '技术质量中心'
	},
	{
		assName: '回款指标',
		assRule: '全年（1-12月）回款额（万元），以自然年度内回款数值为准。',
		standard:
			'完成率计分法：得分=实际完成值/目标值*100*权重完成目标值，得100分，其余按完成率计分，最高120分封顶，最低0分。',
		fromDept: '资产财务中心'
	},
	{
		assName: '净利润',
		assRule: '全年（1-12月）利润总额（万元），以自然年度内财务部门核算的利润总额为准。',
		standard:
			'完成率计分法：得分=实际完成值/目标值*100*权重完成目标值，得100分，其余按完成率计分，最高120分封顶，最低0分。',
		fromDept: '资产财务中心'
	},
	{
		assName: '预算执行率',
		assRule: '预算执行率=实际总成本/年度预算成本支出*100%全年（1-12月）预算执行率（%），以年度财务预算为准。',
		standard: '年度财务预算执行率不高于100%，得100分。年度财务预算执行率每高于目标1%减1分，减分扣完为止。',
		fromDept: '资产财务中心'
	}
]

export const useCompany = ({ formData }) => {
	const ColumnA = ref([
		{
			label: '考核指标',
			prop: 'assName'
		},
		{
			label: '考核细则',
			prop: 'assRule',
			width: '300'
		},
		{
			label: '评分标准',
			prop: 'standard',
			width: '300'
		},
		{
			label: '权重(%)',
			prop: 'weight',
			render: (h, scope) => {
				return <ElInputNumber v-model={scope.row.weight} controls={false} />
			}
		},
		{
			label: '目标值(万元)',
			prop: 'goalValue',
			render: (h, scope) => {
				return <ElInputNumber v-model={scope.row.goalValue} controls={false} />
			}
		},
		{
			label: '数据提供部门',
			prop: 'fromDept'
		}
	])
	const tempObj = {
		考核指标: 'assName',
		考核细则: 'assRule',
		评分标准: 'standard',
		'权重(%)': 'weight',
		'目标值(万元)': 'goalValue',
		数据提供部门: 'fromDept'
	}
	async function handleSuccess({ results }) {
		let data = tool.parsedExcelData(results, 1)
		let tableData = tool.transferExcelData(tempObj, data)
		formData.value.kpiList = tableData
	}
	return {
		ColumnA,
		handleSuccess
	}
}
