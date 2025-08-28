import tool from '@/utils/tool'

export const kpiList = [
	{
		assName: '新签合同额',
		assRule: '全年（1-12月）新签合同额（万元），以自然年度内新签合同为准',
		standard:
			'完成率计分法：得分=实际完成值/目标值*100*权重完成目标值，得100分，其余按完成率计分，最高120分封顶，最低0分。',
		fromDept: '人力行政中心',
	},
	{
		assName: '当年产值金额',
		assRule: '全年（1-12月）回款额（万元），以自然年度内回款数值为准',
		standard:
			'完成率计分法：得分=实际完成值/目标值*100*权重完成目标值，得100分，其余按完成率计分，最高120分封顶，最低0分。',
		weight: 10,
		fromDept: '技术质量中心',
	},
	{
		assName: '回款指标',
		assRule: '全年（1-12月）产值（万元），以自然年度内回款数值为准',
		standard:
			'完成率计分法：得分=实际完成值/目标值*100*权重完成目标值，得100分，其余按完成率计分，最高120分封顶，最低0分。',
		fromDept: '资产财务中心',
	},
	{
		assName: '净利润',
		assRule: '全年（1-12月）利润总额（万元），以自然年度内财务部门核算的利润总额为准',
		standard:
			'完成率计分法：得分=实际完成值/目标值*100*权重完成目标值，得100分，其余按完成率计分，最高120分封顶，最低0分。',
		fromDept: '资产财务中心',
	}
]
export const kpiCompList = [
	{
		assName: '新签合同额',
		assRule: '全年（1-12月）新签合同额（万元），以自然年度内新签合同为准',
		standard:
			'完成率计分法：得分=实际完成值/目标值*100*权重完成目标值，得100分，其余按完成率计分，最高120分封顶，最低0分。',
		weight: 20,
		fromDept: '人力行政中心'
	},
	{
		assName: '当年产值金额',
		assRule: '全年（1-12月）回款额（万元），以自然年度内回款数值为准',
		standard:
			'完成率计分法：得分=实际完成值/目标值*100*权重完成目标值，得100分，其余按完成率计分，最高120分封顶，最低0分。',
		weight: 10,
		fromDept: '技术质量中心'
	},
	{
		assName: '回款指标',
		assRule: '全年（1-12月）产值（万元），以自然年度内回款数值为准',
		standard:
			'完成率计分法：得分=实际完成值/目标值*100*权重完成目标值，得100分，其余按完成率计分，最高120分封顶，最低0分。',
		weight: 20,
		fromDept: '资产财务中心'
	},
	{
		assName: '净利润',
		assRule: '全年（1-12月）利润总额（万元），以自然年度内财务部门核算的利润总额为准',
		standard:
			'完成率计分法：得分=实际完成值/目标值*100*权重完成目标值，得100分，其余按完成率计分，最高120分封顶，最低0分。',
		weight: 10,
		fromDept: '资产财务中心'
	}
]
export const manageList = [
	{
		assName: '分管部门、生产院、分子公司年度履职情况',
		assRule: 'Σ（全年1-12月分管部门、生产院、分子公司年度考核得分）',
		standard: '总分100分，取分管部门、生产院、分子公司年度综合考核得分平均值',
		weight: 30
	}
]
export const bpiList = [
	{
		assName: '个人履职尽责360度综合考评得分',
		assRule: '年终组织班子成员进行360度测评，以360度测评得分为准。360度测评详见附件',
		standard: '总分100分，以上级、平级、下级、自己测评得分为准',
		weight: 10
	}
]
export const teamAssRecordVoList = [
	{
		assYear: '2025',
		dictType: '考核类型',
		dictName: '成功申报发明专利的并授权',
		memo: ''
	},
	{
		assYear: '2025',
		dictType: '考核类型',
		dictName: '主持由政府部门主导的省（部）级科研项目',
		memo: ''
	},
	{
		assYear: '2025',
		dictType: '减分',
		dictName: '不按照公司要求配合工作',
		memo: ''
	}
]

export const useTroupe = ({ formData }) => {
	const tempArr = ['新签合同额', '当年产值金额', '回款指标', '净利润']
	const ColumnA = computed(() => {
		return [
			{
				label: '考核指标',
				prop: 'assName',
				render: (h, scope) => {
					if (tempArr.includes(scope.row.assName)) return scope.row.assName
					return <ElInput v-model={scope.row.assName} />
				}
			},
			{
				label: '考核细则',
				prop: 'assRule',
				width: '300',
				render: (h, scope) => {
					if (tempArr.includes(scope.row.assName)) return scope.row.assRule
					return <ElInput type="textarea" autosize={{ minRows: 2 }} v-model={scope.row.assRule} />
				}
			},
			{
				label: '评分标准',
				prop: 'standard',
				width: '300',
				render: (h, scope) => {
					if (tempArr.includes(scope.row.assName)) return scope.row.standard
					return <ElInput type="textarea" autosize={{ minRows: 2 }} v-model={scope.row.standard} />
				}
			},
			{
				label: '考核权重(%)',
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
				prop: 'fromDept',
				hidden: formData.value.perfAssType !== '业务类',
				notExport: formData.value.perfAssType !== '业务类'
			}
		]
	})
	const tempObj = {
		考核指标: 'assName',
		考核细则: 'assRule',
		评分标准: 'standard',
		'考核权重(%)': 'weight',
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
