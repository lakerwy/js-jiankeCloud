// 格式化数字 千分位 两位小数
export function formatNumber(value) {
	// 格式化数字为两位小数显示
	if (value) {
		let temp = parseFloat(value).toFixed(2)
		temp = String(Number(temp))
		return temp.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
	}
}

// 数据转换千分位和还原
export function setNumThousand(num, isRest) {
	if (isRest) return `${num}`.replace(/\$\s?|(,*)/g, '')
	return `${num}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

//分割千分位
export function thousandBitSeparator(num) {
	num = parseFloat(num).toFixed(2)
	return `${num}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

export const rules = [
	{ prop: 'projectName', label: '项目名称' },
	{ prop: 'contractType', label: '合作类型' },
	{ prop: 'unitName', label: '合作单位' },
	{ prop: 'region', label: '所属区域' },
	{ prop: 'contractAmount', label: '合同金额' },
	{ prop: 'receiveAmountAcc', label: '累计回款' },
	{ prop: 'receiveAmount', label: '本次回款' },
	// { prop: 'receiveAmountTime', label: '本次回款时间' },
	{ prop: 'manageAmount', label: '本次管理费' },
	{ prop: 'payAmount', label: '本次拨付金额' },
	// { prop: 'submitXzTime', label: '递交行政时间' },
	// { prop: 'submitCwTime', label: '递交财务时间' }
]
