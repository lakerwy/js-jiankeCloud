export const htObj = {
	contractNo: '合同编号',
	projectName: '合同名称',
	secondparty: '乙方',
	industryClassification: '行业分类',
	bizProjectType: '项目类型',
	isConsortium: '是否联合体',
	isEpc: '是否EPC',
	secondLevel: '类别（旧）',
	contractAmount: '建科所占金额(元)',
	counterparty: '合同相对方',
	investScale: '投资规模',
	companyOrDepartment: '责任部门',
	manageDept: '项目开拓部门',
	owner: '负责人',
	register: '合同签订人',
	sealDate: '合同盖章日期',
	filingDate: '归档日期',
	isFiling: '原件归档',
	htstatus: '项目状态',
	bizProjectLocation: '建设地点',
	region: '所属大区',
	sumAmount: '合同总额',
	description: '项目规模描述'
}

export const hasOptions = [
	{
		label: '存在',
		value: '1'
	},
	{
		label: '不存在',
		value: '0'
	}
]
export const hasArray = [
	{
		label: '含有合同扫描件',
		value: 'hasHtAttach'
	},
	{
		label: '含有竣工资料',
		value: 'hasJgAttach'
	},
	{
		label: '含有图审合格证',
		value: 'hasTsAttach'
	},
	{
		label: '含有中标通知书',
		value: 'hasZbAttach'
	}
]

// 款项性质
export const feeTypeOptions = [
	{
		label: '预付款',
		value: '预付款'
	},
	{
		label: '里程碑付款',
		value: '里程碑付款'
	},
	{
		label: '进度款',
		value: '进度款'
	},
	{
		label: '验收款',
		value: '验收款'
	},
	{
		label: '质保金',
		value: '质保金'
	},
	{
		label: '其他',
		value: '其他'
	}
]
