export const registerColumns = [
	{
		title: '注册类别',
		dataIndex: 'certTypeDict'
	},
	{
		title: '级别',
		dataIndex: 'levelDict'
	},
	{
		title: '姓名',
		dataIndex: 'name'
	},
	{
		title: '专业',
		dataIndex: 'major',
		width: '210'
	},
	{
		title: '身份证号',
		dataIndex: 'idNumber',
		width: '180'
	},
	{
		title: '证书编号',
		dataIndex: 'certNo'
	},
	{
		title: '有效期',
		dataIndex: 'validity'
	},
	{
		title: '注册单位',
		dataIndex: 'unit'
	}
]
export const trainColumns = [
	{
		title: '证书名称',
		dataIndex: 'certTypeDict'
	},
	{
		title: '类别/工种',
		dataIndex: 'levelDict'
	},
	{
		title: '姓名',
		dataIndex: 'name'
	},
	{
		title: '身份证号',
		dataIndex: 'idNumber'
	},
	{
		title: '证书编号',
		dataIndex: 'certNo'
	},
	{
		title: '有效期',
		dataIndex: 'validity'
	},
	{
		title: '发证单位',
		dataIndex: 'unit'
	},
	{
		title: '证书所在单位',
		dataIndex: 'certUnit'
	}
]
export const ranksColumns = [
	{
		title: '姓名',
		dataIndex: 'name'
	},
	{
		title: '身份证号',
		dataIndex: 'idNumber'
	},
	{
		title: '资格证名称',
		dataIndex: 'certTypeDict'
	},
	{
		title: '专业名称',
		dataIndex: 'major'
	},
	{
		title: '证书编号',
		dataIndex: 'certNo'
	},
	{
		title: '授予(批准)时间',
		dataIndex: 'certSealNo'
	},
	{
		title: '发证单位',
		dataIndex: 'unit'
	},
	{
		title: '发证日期',
		dataIndex: 'issueDate'
	}
]
export function getChildNodesByName(id, tree) {
	const parentNode = tree.find((node) => node.id === id)
	if (parentNode && parentNode.children) {
		return parentNode.children
	} else {
		return []
	}
}
// 0 - 有效 1-无效
export const certStatusDict = {
	EFFECTIVE: '0',
	INVALID: '1'
}
export function tagTypeFmt(v) {
	if (v == '临近六个月') {
		return 'info'
	} else if (v == '临近一个月') {
		return 'warning'
	} else if (v == '已过期') {
		return 'danger'
	}
}
// 注册单位
export const unitOptions = [
	{
		value: '湖北建科工程技术有限公司'
	},
	{
		value: '湖北建科国际工程有限公司'
	},
	{
		value: '宜昌建科工程有限公司'
	},
	{
		value: '湖北建科汇智工程有限公司'
	},
	{
		value: '湖北建科时代智能建造有限公司'
	}
]

// 证书所在单位
// export const certUnitOptions = [
// 	{
// 		value: '湖北建科工程技术有限公司'
// 	},
// 	{
// 		value: '湖北建科国际工程有限公司'
// 	},
// 	{
// 		value: '宜昌建科工程有限公司'
// 	},
// 	{
// 		value: '湖北数建工程有限公司'
// 	},
// 	{
// 		value: '湖北建科时代智能建造有限公司'
// 	},
// 	{
// 		value: '湖北建科汇智工程有限公司'
// 	}
// ]
