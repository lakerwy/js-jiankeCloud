// 单位类型 index
import { formatNumber } from '@/views/flw/customform/paymentOrder/fundCom'
import moment from 'moment'
import UserSelect from '@/views/honor/component/userSelect.vue'

export const divistionIndexDict = {
	项目牵头方: 1,
	项目成员方: 2,
	内部牵头生产部门: 3,
	内部协同生产部门: 4,
	合作单位: 5
}

// 计划项目生产分工
export const divisionTable = [
	{
		weight: 1,
		index: 1,
		planUnit: '项目牵头方',
		planOwn: '',
		unitName: '',
		jobDescription: '',
		planMemo: ''
	},
	{
		weight: 2,
		index: 2,
		planUnit: '项目成员方',
		planOwn: '',
		unitName: '',
		jobDescription: '',
		planMemo: ''
	},
	{
		weight: 3,
		index: 3,
		planUnit: '内部牵头生产部门',
		planOwn: '',
		unitName: '',
		jobDescription: '',
		planMemo: ''
	},
	{
		weight: 4,
		index: 4,
		planUnit: '内部协同生产部门',
		planOwn: '',
		unitName: '',
		jobDescription: '',
		planMemo: ''
	},
	{
		weight: 5,
		index: 5,
		planUnit: '合作单位',
		planOwn: '',
		unitName: '',
		jobDescription: '',
		planMemo: ''
	}
]

// 标前风险识别
export const riskTable = [
	{
		key: 1,
		index: 1,
		riskType: '项目及业主方资信风险',
		riskItem: '(1)项目来源及可靠性情况',
		riskContent: '',
		riskSolution: '',
		riskLevel: '',
		riskMemo: ''
	},
	{
		key: 2,
		index: 1,
		riskType: '项目及业主方资信风险',
		riskItem: '(2)项目业主方法人主体资格情况',
		riskContent: '',
		riskSolution: '',
		riskLevel: '',
		riskMemo: ''
	},
	{
		key: 3,
		index: 2,
		riskType: '合作方资信风险',
		riskItem: '(1)合作方法人主体资格情况',
		riskContent: '',
		riskSolution: '',
		riskLevel: '',
		riskMemo: ''
	},
	{
		key: 4,
		index: 2,
		riskType: '合作方资信风险',
		riskItem: '(2)合作方个人情况',
		riskContent: '',
		riskSolution: '',
		riskLevel: '',
		riskMemo: ''
	},
	{
		key: 5,
		index: 3,
		riskType: '项目效益风险',
		riskItem: '(1)项目收入情况分析',
		riskContent: '',
		riskSolution: '',
		riskLevel: '',
		riskMemo: ''
	},
	{
		key: 6,
		index: 3,
		riskType: '项目效益风险',
		riskItem: '(2)项目成本估算分析',
		riskContent: '',
		riskSolution: '',
		riskLevel: '',
		riskMemo: ''
	},
	{
		key: 7,
		index: 4,
		riskType: '项目资金风险',
		riskItem: '(1)项目资金来源可靠性分析',
		riskContent: '',
		riskSolution: '',
		riskLevel: '',
		riskMemo: ''
	},
	{
		key: 8,
		index: 4,
		riskType: '项目资金风险',
		riskItem: '(2)项目垫资风险预判',
		riskContent: '',
		riskSolution: '',
		riskLevel: '',
		riskMemo: ''
	},
	{
		key: 9,
		index: 5,
		riskType: '项目资源风险',
		riskItem: '(1)劳务分包资源',
		riskContent: '',
		riskSolution: '',
		riskLevel: '',
		riskMemo: ''
	},
	{
		key: 10,
		index: 5,
		riskType: '项目资源风险',
		riskItem: '(2)专业分包资源',
		riskContent: '',
		riskSolution: '',
		riskLevel: '',
		riskMemo: ''
	},
	{
		key: 11,
		index: 5,
		riskType: '项目资源风险',
		riskItem: '(3)物资采购资源',
		riskContent: '',
		riskSolution: '',
		riskLevel: '',
		riskMemo: ''
	},
	{
		key: 12,
		index: 5,
		riskType: '项目资源风险',
		riskItem: '(4)机械租赁资源',
		riskContent: '',
		riskSolution: '',
		riskLevel: '',
		riskMemo: ''
	},
	{
		key: 13,
		index: 5,
		riskType: '项目资源风险',
		riskItem: '(5)技术咨询资源',
		riskContent: '',
		riskSolution: '',
		riskLevel: '',
		riskMemo: ''
	},
	{
		key: 14,
		index: 5,
		riskType: '项目资源风险',
		riskItem: '(6)物业服务资源',
		riskContent: '',
		riskSolution: '',
		riskLevel: '',
		riskMemo: ''
	},
	{
		key: 15,
		index: 6,
		riskType: '项目环境风险',
		riskItem: '(1)项目安全文明施工风险分析',
		riskContent: '',
		riskSolution: '',
		riskLevel: '',
		riskMemo: ''
	},
	{
		key: 16,
		index: 6,
		riskType: '项目环境风险',
		riskItem: '(2)项目职业健康风险分析',
		riskContent: '',
		riskSolution: '',
		riskLevel: '',
		riskMemo: ''
	},
	{
		key: 17,
		index: 6,
		riskType: '项目环境风险',
		riskItem: '(3)项目周边第三方风险分析',
		riskContent: '',
		riskSolution: '',
		riskLevel: '',
		riskMemo: ''
	},
	{
		key: 18,
		index: 7,
		riskType: '项目履约风险',
		riskItem: '(1)项目勘察设计质量风险',
		riskContent: '',
		riskSolution: '',
		riskLevel: '',
		riskMemo: ''
	},
	{
		key: 19,
		index: 7,
		riskType: '项目履约风险',
		riskItem: '(2)项目施工质量风险',
		riskContent: '',
		riskSolution: '',
		riskLevel: '',
		riskMemo: ''
	},
	{
		key: 20,
		index: 7,
		riskType: '项目履约风险',
		riskItem: '(3)项目竣工验收风险',
		riskContent: '',
		riskSolution: '',
		riskLevel: '',
		riskMemo: ''
	},
	{
		key: 21,
		index: 7,
		riskType: '项目履约风险',
		riskItem: '(4)项目维修维保风险',
		riskContent: '',
		riskSolution: '',
		riskLevel: '',
		riskMemo: ''
	}
]

// 投标估算 - 汇总
export const summaryTable = [
	{
		key: 1,
		index: 1,
		type: '收入汇总（生产单位）',
		firstOrgId: '',
		content: '',
		money: 0,
		ratio: 0,
		sum: 0
	},
	{
		key: 21,
		index: 2,
		type: '成本汇总',
		content: '责任上缴',
		money: 0,
		ratio: 0,
		sum: 0
	},
	{
		key: 22,
		index: 2,
		type: '成本汇总',
		content: '分包费',
		money: 0,
		ratio: 0,
		sum: 0
	},
	// {
	// 	key: 23,
	// 	index: 2,
	// 	type: '成本汇总',
	// 	content: '外部分包费',
	// 	money: 0,
	// 	ratio: 0,
	// 	sum: 0
	// },
	{
		key: 24,
		index: 2,
		type: '成本汇总',
		content: '经营费',
		money: 0,
		ratio: 0,
		sum: 0
	},
	{
		key: 25,
		index: 2,
		type: '成本汇总',
		content: '技术服务费',
		money: 0,
		ratio: 0,
		sum: 0
	},
	{
		key: 26,
		index: 2,
		type: '成本汇总',
		content: '项目间接费',
		money: 0,
		ratio: 0,
		sum: 0
	},
	{
		key: 27,
		index: 2,
		type: '成本汇总',
		content: '固定资产折旧摊销费',
		money: 0,
		ratio: 0,
		sum: 0
	},
	{
		key: 28,
		index: 2,
		type: '成本汇总',
		content: '税费',
		money: 0,
		ratio: 0,
		sum: 0
	},
	{
		key: 29,
		index: 2,
		type: '成本汇总',
		content: '其他费用：请备注说明',
		money: 0,
		ratio: 0,
		sum: 0
	},
	{
		key: 41,
		index: 3,
		type: '上缴汇总',
		content: '责任上缴',
		money: 0,
		ratio: 0,
		sum: 0
	},
	{
		key: 42,
		index: 3,
		type: '上缴汇总',
		content: '技术服务费',
		money: 0,
		ratio: 0,
		sum: 0
	},
	{
		key: 51,
		index: 4,
		type: '效益汇总（生产单位）',
		firstOrgId: '',
		content: '',
		money: 0,
		ratio: 0,
		sum: 0
	}
]

export const rules = [
	{
		prop: 'undertakeDept',
		label: '项目承接部门'
	},
	{
		prop: 'prjName',
		label: '项目名称'
	},
	{
		prop: 'contractor',
		label: '顾问联系人'
	},

	{
		prop: 'contractType',
		label: '项目承接类型'
	},
	{
		prop: 'contractRange',
		label: '项目承接范围'
	},
	{
		prop: 'manageType',
		label: '项目管理模式'
	},
	{
		prop: 'businessType',
		label: '承接业务类型'
	},
	{
		prop: 'isTag',
		label: '业绩/战略发展'
	},

	{
		prop: 'bidType',
		label: '评标办法'
	},

	{
		prop: 'suretyType',
		label: '履约保证金'
	},

	{
		prop: 'bidDate',
		label: '开标日期'
	},
	{
		prop: 'attach',
		label: '附件'
	},
]

// 部门负责人
export const unitUsers = [
	'邬毛志',
	'刘瑞东',
	'宋光',
	'刘进军',
	'殷伟哲',
	'李黎',
	'吴佳',
	'沈蕾',
	'刘佳',
	'严驰',
	'侯冬冬',
	'段鄂峰',
	'李文波',
	'徐煦',
	'何欣融',
	'魏巍',
	'杨泽伟',
	'许普峰',
	'陈曦',
	'王宁平',
	'李华兵',
	'许立华',
	'马俊',
	'程国辉',
	'刘海桃',
	'殷天武',
	'邹剑',
	'袁威',
	'彭凯',
	'唐飞',
	'许开军',
	'刘健',
	'熊延斌',
	'石裕浪',
	'王利民',
	'刘剑锋',
	'王洋',
	'熊建朋',
	'施先杰',
	'屈鹏飞',
	'耿伟建',
	'孟成',
	'杨兵'
]

export const companyOptoion = [
	{ label: '新能源工程设计研究院' },
	{ label: '水利水电规划设计研究院' },
	{ label: '物流与工业工程规划设计院' },
	{ label: '市政设计一院' },
	{ label: '建筑设计研究院' },
	{ label: '环境资源设计院' },
	{ label: '能源动力设计院' },
	{ label: '交通规划设计院' },
	{ label: '勘察设计院' },
	{ label: '工程总承包' },
	{ label: '招投标部' }
]

export const supplyOption = [
	{ label: '专业分包', value: '专业分包' },
	{ label: '物资分包', value: '物资分包' },
	{ label: '劳务分包', value: '劳务分包' },
	{ label: '后勤分包', value: '后勤分包' },
	{ label: '经营费分包', value: '经营费分包' },
	{ label: '利润分包', value: '利润分包' }
]

export function getBidDays(start, end) {
	if (start && end) {
		return moment(end).diff(start, 'days')
	} else {
		return ''
	}
}

export function useRiskColumn(options) {
	const esDetailColumn = ref([
		{
			label: '序号',
			type: 'index',
			width: 55,
			align: 'center'
		},
		{
			label: '工作内容分解',
			prop: 'workContent',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.workContent} placeholder="" />
			}
		},
		{
			label: '工作计划开始日期',
			prop: 'startDate',
			labelClassName: 'labelRequired',
			width: 140,
			render: (h, scope) => {
				return (
					<ElDatePicker
						type="date"
						v-model={scope.row.startDate}
						placeholder="选择日期"
						className="time-picker"
						style="width: 100%"
						value-format="YYYY-MM-DD"></ElDatePicker>
				)
			}
		},
		{
			label: '工作计划结束日期',
			prop: 'endDate',
			width: 140,
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<ElDatePicker
						type="date"
						disabled-date={(time) => options.detailDisabledDate(time, scope.$index)}
						v-model={scope.row.endDate}
						placeholder="选择日期"
						className="time-picker"
						style="width: 100%"
						value-format="YYYY-MM-DD"></ElDatePicker>
				)
			}
		},
		{
			label: '计划工期（日历天）',
			prop: 'planDay',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				let planDay = getBidDays(scope.row.startDate, scope.row.endDate)
				return planDay
			}
		},
		{
			label: '生产单位/分公司',
			prop: 'subCompany',
			labelClassName: 'labelRequired',
			width: 150,
			render: (h, scope) => {
				let temp = companyOptoion.map((item, index) => {
					return <el-option value={item.label} key={index}></el-option>
				})
				return (
					<el-select clearable v-model={scope.row.subCompany}>
						{temp}
					</el-select>
				)
			}
		},
		{
			label: '项目组负责人',
			prop: 'charger',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <UserSelect v-model={scope.row.charger} isMultiple={false} />
			}
		},
		{
			label: '项目组成员/设计师',
			prop: 'designer',
			labelClassName: 'labelRequired',
			width: 158,
			render: (h, scope) => {
				return <UserSelect v-model={scope.row.designer} maxTags={1} />
			}
		}
	])
	const riskColumn = ref([
		{
			label: '序号',
			type: 'index',
			width: 55,
			align: 'center'
		},
		{
			label: '工作内容分解',
			prop: 'workContent',
			labelClassName: 'labelRequired'
		},
		{
			label: '计划分包单位名称',
			prop: 'subcontractor',
			labelClassName: 'labelRequired'
		},
		{
			label: '计划分包单位工作内容',
			prop: 'subWorkcontent',
			labelClassName: 'labelRequired'
		},
		{
			label: '计划分包金额（含税，元）',
			prop: 'planAmount',
			labelClassName: 'labelRequired'
		},
		{
			label: '计划发起招标需求时间',
			prop: 'planStartDate',
			labelClassName: 'labelRequired'
		},
		{
			label: '计划分包签约时间',
			prop: 'planSignDate',
			labelClassName: 'labelRequired'
		},
		{
			label: '计划分包开工/供货时间',
			prop: 'planSupplyDate',
			labelClassName: 'labelRequired'
		},
		{
			label: '属性',
			prop: 'property',
			labelClassName: 'labelRequired'
		},
		{
			label: '生产单位/分公司',
			prop: 'subCompany'
		},
		{
			label: '项目组负责人',
			prop: 'charger'
		},
		{
			align: 'center',
			width: 130,
			fixed: 'right',
			prop: 'control',
			renderHeader: ({ column, $index }) => {
				return (
					<ElButton type="primary" size="small" onClick={() => options.riskAdd()}>
						添加
					</ElButton>
				)
			},
			render: (h, scope) => {
				return (
					<div>
						<ElButton type="waring" size="small" onClick={() => options.riskEdit(scope.$index, scope.row)}>
							编辑
						</ElButton>
						<ElButton type="danger" size="small" onClick={() => options.riskDelete(scope.$index, scope.row)}>
							删除
						</ElButton>
					</div>
				)
			}
		}
	])
	return { riskColumn, esDetailColumn }
}
