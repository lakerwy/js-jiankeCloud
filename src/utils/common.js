import { ElMessageBox } from 'element-plus'
import Swal from 'sweetalert'

// swal 封装
export function Swall(icon = 'success', text = '') {
	// info success warning error
	Swal({
		icon: icon,
		text: text,
		button: false,
		timer: 2000
	})
}

// 获取随机数
export function randomCode(len = 4) {
	const sCode = 'a,b,c,d,e,f,g,h,i,j,k,m,n,p,q,r,s,t,u,v,w,x,y,z,1,2,3,4,5,6,7,8,9'
	const aCode = sCode.split(',')
	let codeArr = []
	for (let i = 0; i < len; i++) {
		let j = Math.floor(Math.random() * aCode.length)
		codeArr.push(aCode[j]) //得到随机的一个内容
	}

	const randomStr = codeArr.join('')
	return randomStr
}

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

export function errorAlert(msg) {
	ElMessageBox.alert(`${msg}，<br />请确认后再提交`, '无法提交', {
		confirmButtonText: '确定',
		type: 'error',
		dangerouslyUseHTMLString: true,
		customStyle: {
			'--el-messagebox-width': '550px'
		}
	})
}
