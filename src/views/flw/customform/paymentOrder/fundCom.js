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
