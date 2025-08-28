import tool from '@/utils/tool'

export const kpiList = [
	{
		assName: '湖北建科国际工程有限公司压力管道设计（GB1、GB2、GCD）资质延续',
		assRule: '2025年8月17日完成线下评审',
		standard: '按时完成换证得5分，每延迟一天完成扣0.5分'
	},
	{
		assName: '湖北建科国际工程有限公司勘察劳务（凿井、钻探工程）资质延续',
		assRule: '2025年5月22日前完成延续换证',
		standard: '按时完成得2分，每延迟一天完成扣0.2分'
	}
]
export const budgeList = [
	{
		assName: '预算执行率',
		assRule: '全年（1-12月）中心/部门预算执行率（%），以年度财务预算为准。',
		standard:
			'预算执行率=实际总成本/年度预算成本支出*100%年度财务预算执行率不高于100%，得100分。年度财务预算执行率每高于目标1%减1分，减分扣完为止。',
		weight: 10,
		goalValue: 100,
		fromDept: '资产财务中心'
	}
]
export const companyList = [
	{
		assName: '集团经营业绩考核得分',
		assRule: '根据集团当年度所有的经营收入完成情况核算得分',
		standard:
			'完成率计分法：得分=实际完成值/目标值*100*权重完成目标值，得100分，其余按完成率计分，最高120分封顶，最低0分??',
		weight: 15,
		goalValue: '--',
		fromDept: '资产财务中心'
	}
]
export const orgDutyList = [
	{
		assName: '年度重点工作任务完成情况',
		assRule: '依据公司战略规划制定本中心/部门年度重点工作任务清单',
		standard: '根据年度重点工作任务清单评分细则进行评分，总分100分',
		weight: 15,
		goalValue: '100',
		fromDept: '人力行政中心'
	}
]

export const useFunctional = ({ formData }) => {
	const ColumnA = ref([
		{
			label: '指标名称',
			prop: 'assName',
			width: '200'
		},
		{
			label: '考核细则',
			prop: 'assRule',
			width: '150'
		},
		{
			label: '计算公式',
			prop: 'standard',
			width: '150'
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
			label: '计划完成时间',
			prop: 'planCompTime',
			width: '140',
			render: (h, scope) => {
				return (
					<el-date-picker v-model={scope.row.planCompTime} type="date" value-format="YYYY-MM-DD" placeholder="请选择" />
				)
			}
		},
		{
			label: '数据提供部门',
			prop: 'fromDept',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.fromDept} />
			}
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
