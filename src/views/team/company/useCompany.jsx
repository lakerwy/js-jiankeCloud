import tool from '@/utils/tool'

export const kpiList = [
	{
		assName: '新签合同总额',
		assRule: '全年（1-12月）新签合同额（万元），以自然年度内新签合同为准',
		standard: '完成率计分法：得分=实际完成值/目标值*100*权重达到目标值得100分，最高加20分，减分扣完为止',
		weight: 20
	},
	{
		assName: '收入总额',
		assRule: '全年（1-12月）回款额（万元），以自然年度内回款数值为准',
		standard: '完成率计分法：得分=实际完成值/目标值*100*权重达到目标值得100分，最高加20分，减分扣完为止',
		weight: 30
	},
	{
		assName: '产值',
		assRule: '全年（1-12月）产值（万元），以自然年度内回款数值为准',
		standard: '完成率计分法：得分=实际完成值/目标值*100*权重达到目标值得100分，最高加20分，减分扣完为止',
		weight: 20
	},
	{
		assName: '利润总额',
		assRule: '全年（1-12月）利润总额（万元），以自然年度内财务部门核算的利润总额为准',
		standard: '完成率计分法：得分=实际完成值/目标值*100*权重达到目标值得100分，最高加20分，减分扣完为止',
		weight: 30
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
		}
	])
	const tempObj = {
		'目标值(万元)': 'goalValue'
	}
	async function handleSuccess({ results }) {
		let data = tool.parsedExcelData(results, 1)
		console.log('gzData', data)
		let tableData = tool.transferExcelData(tempObj, data)
		console.log('gzTable', tableData)
		formData.value.kpiList = formData.value.kpiList.map((item, index) => {
			return {
				...item,
				goalValue: tableData[index]?.goalValue
			}
		})
	}
	return {
		ColumnA,
		handleSuccess
	}
}
