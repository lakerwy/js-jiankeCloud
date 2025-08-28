export const Columuns = [
	{
		label: '公司名称',
		prop: 'companyName',
		width: 300
	},
	{
		label: '类别',
		prop: 'type',
		width: 120
	},
	{
		label: '经营范围',
		prop: 'businessScope'
	},

	{
		label: '成立日期',
		prop: 'establishText',
		width: 120
	},
	{
		label: '法定代表人',
		prop: 'legalRepresentative',
		width: 120
	},
	{
		label: '最后一次更新时间',
		prop: 'updateTime',
		width: 200
	}
]

export const typeOptions = [{ label: '总公司' }, { label: '子公司' }, { label: '分公司' }, { label: '合资公司' }]

export const positionOptions = [
	{ label: '董事' },
	{ label: '执行董事' },
	{ label: '监事' },
	{ label: '经理' },
	{ label: '财务负责人' },
	{ label: '联络员' },
	{ label: '其他人员' }
]

export const changeOptions = [
	{ label: '公司名称' },
	{ label: '注册资本' },
	{ label: '法定代表人' },
	{ label: '股东及股权' },
	{ label: '经营范围' },
	{ label: '经营期限' },
	{ label: '注册地址' },
	{ label: '董事、监事、高级管理人员' },
	{ label: '公司章程变' },
	{ label: '企业类型' },
	{ label: '分支机构' },
	{ label: '财务负责人员' },
	{ label: '税务登记信息' },
	{ label: '其他特定事项' }
]

export const cmRules = [
	{ label: '公司名称', prop: 'companyName' },
	{ label: '统一社会信用代码', prop: 'corpCode' },
	{ label: '类别', prop: 'type' },
	{ label: '经营范围', prop: 'businessScope' },
	{ label: '注册资本', prop: 'registeredCapital' },
	{ label: '实缴资本', prop: 'paidinCapital' },
	{ label: '住所', prop: 'address' },
	{ label: '成立日期', prop: 'establishTime' },
	{ label: '法定代表人', prop: 'legalRepresentative' },
	{ label: '法定代表人身份信息', prop: 'legalRepresentativeId' },
	{ label: '经营期限类型', prop: 'businessTermType' },
	{ label: '经营期限开始日期', prop: 'businessTermStart' }
]

export const shareRules = [
	{ label: '股东名称', prop: 'name' },
	{ label: '统一社会信用代码', prop: 'corpCode' },
	{ label: '持股比例', prop: 'percent' },
	{ label: '认缴出资额', prop: 'subMoney' },
	{ label: '认缴出资日期', prop: 'subDate' },
	{ label: '实缴出资额', prop: 'paidMoney' },
	{ label: '实缴出资日期', prop: 'paidDate' }
]
export const personRules = [
	{ label: '姓名', prop: 'name' },
	{ label: '职务', prop: 'position' }
]
