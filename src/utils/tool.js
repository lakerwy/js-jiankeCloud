import { Swall } from './common'
import FileSaver from 'file-saver'
import * as XLSX from 'xlsx'
import _ from 'lodash'
import { jsPDF } from 'jspdf'
const tool = {}

// localStorage
tool.data = {
	set(table, settings) {
		const _set = JSON.stringify(settings)
		return localStorage.setItem(table, _set)
	},
	get(table) {
		let data = localStorage.getItem(table)
		try {
			data = JSON.parse(data)
		} catch (err) {
			return null
		}
		return data
	},
	remove(table) {
		return localStorage.removeItem(table)
	},

	clear() {
		return localStorage.clear()
	}
}

// sessionStorage
tool.session = {
	set(table, settings) {
		const _set = JSON.stringify(settings)
		return sessionStorage.setItem(table, _set)
	},
	get(table) {
		let data = sessionStorage.getItem(table)
		try {
			data = JSON.parse(data)
		} catch (err) {
			return null
		}
		return data
	},
	remove(table) {
		return sessionStorage.removeItem(table)
	},
	clear() {
		return sessionStorage.clear()
	}
}

// 千分符
tool.groupSeparator = (num) => {
	num = `${num}`
	if (!num.includes('.')) num += '.'

	return num
		.replace(/(\d)(?=(\d{3})+\.)/g, ($0, $1) => {
			return `${$1},`
		})
		.replace(/\.$/, '')
}

// 获取所有字典数组
tool.dictDataAll = () => {
	return tool.data.get('DICT_TYPE_TREE_DATA')
}

// 字典翻译方法，界面插槽使用方法 {{ $TOOL.dictType('sex', record.sex) }}
tool.dictTypeData = (dictValue, value) => {
	const dictTypeTree = tool.dictDataAll()
	if (!dictTypeTree) {
		return '需重新登录'
	}
	const tree = dictTypeTree.find((item) => item.dictValue === dictValue)
	if (!tree) {
		return '无此字典'
	}
	const children = tree.children
	const dict = children.find((item) => item.dictValue === value)
	return dict ? dict.dictLabel : '无此字典项'
}

// 获取某个code下字典的列表，多用于字典下拉框
tool.dictTypeList = (dictValue) => {
	const dictTypeTree = tool.dictDataAll()
	if (!dictTypeTree) {
		return []
	}
	const tree = dictTypeTree.find((item) => item.dictValue === dictValue)
	if (tree && tree.children) {
		return tree.children
	}
	return []
}

// 获取某个code下字典的列表，基于dictTypeList 改进，保留老的，逐步替换
tool.dictList = (dictValue) => {
	const dictTypeTree = tool.dictDataAll()
	if (!dictTypeTree) {
		return []
	}
	const tree = dictTypeTree.find((item) => item.dictValue === dictValue)

	if (tree) {
		return tree.children.map((item) => {
			return {
				value: item['dictValue'],
				label: item['name']
			}
		})
	}
	return []
}

// 生成UUID
tool.snowyUuid = () => {
	let uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
		let r = (Math.random() * 16) | 0,
			v = c === 'x' ? r : (r & 0x3) | 0x8
		return v.toString(16)
	})
	// 首字符转换成字母
	return 'xn' + uuid.slice(2)
}
//提交✔审核×详情×--提交时可修改
tool.getIsDisabled = (buttons) => {
	const shouldShowButtons = buttons.filter((button) => button.value === 'SHOW')
	const hasSaveOrSubmitButton = shouldShowButtons.some((button) => button.key === 'SAVE' || button.key === 'SUBMIT')
	return !hasSaveOrSubmitButton
}
//提交×审核✔详情×--审核时可修改
tool.getIsApprovel = (buttons) => {
	const shouldShowButtons = buttons.filter((button) => button.value === 'SHOW')
	const hasSaveOrSubmitButton = shouldShowButtons.some((button) => button.key === 'PASS' || button.key === 'REJECT')
	return !hasSaveOrSubmitButton
}
//提交✔审核✔详情×--提交和审核时可修改
tool.getIsApprovelAndSave = (buttons) => {
	const hasSaveOrSubmitButton = buttons && buttons.length > 0
	return !hasSaveOrSubmitButton
}
tool.getButtonPermissionObj = (buttons) => {
	let shouldShowButtons = buttons.filter((button) => button.value === 'SHOW')
	let obj = {
		submit: true,
		approve: true,
		both: true
	}
	if (buttons) {
		obj.submit = !shouldShowButtons.some((button) => button.key === 'SAVE' || button.key === 'SUBMIT')
		obj.approve = !shouldShowButtons.some((button) => button.key === 'PASS' || button.key === 'REJECT')
		obj.both = !(buttons && buttons.length > 0)
	}
	return obj
}

// 获取主机域名
tool.getHost = () => {
	return window.location.origin
}
// 正则表达式匹配合格的身份证号
tool.checkIDNumber = (idNumber) => {
	// 获取出生日期
	let birthDate
	if (idNumber.length === 15) {
		birthDate = '19' + idNumber.substr(6, 2) + '-' + idNumber.substr(8, 2) + '-' + idNumber.substr(10, 2)
	} else {
		birthDate = idNumber.substr(6, 4) + '-' + idNumber.substr(10, 2) + '-' + idNumber.substr(12, 2)
	}

	// 计算年龄
	let today = new Date()
	let birthYear = parseInt(birthDate.substr(0, 4))
	let birthMonth = parseInt(birthDate.substr(5, 2)) - 1 // 月份从0开始计数
	let birthDay = parseInt(birthDate.substr(8, 2))
	let age = today.getFullYear() - birthYear
	if (today.getMonth() < birthMonth || (today.getMonth() === birthMonth && today.getDate() < birthDay)) {
		age-- // 未过生日，减1岁
	}

	return {
		birthDate,
		age
	}
}
tool.checkRequired = (array, obj) => {
	let hasError = false
	let label
	for (const item of array.filter((item) => item.required != false)) {
		let prop
		if (typeof item === 'string') {
			prop = item
		} else if (typeof item === 'object' && item.hasOwnProperty('prop')) {
			prop = item.prop
		} else {
			throw new Error('Invalid array format')
		}
		label = typeof item === 'string' ? item : item.label
		if (
			!obj.hasOwnProperty(prop) ||
			((obj[prop] === undefined || obj[prop] === '' || obj[prop] === null) &&
				(!Array.isArray(obj[prop]) || obj[prop].length == 0)) ||
			(Array.isArray(obj[prop]) && obj[prop].length == 0)
		) {
			hasError = true
			break
		}
	}
	if (hasError) {
		if (tool.data.get('flowButtonType') !== 'SAVE') {
			Swall('error', `请补全*或红色必填信息(${label})`)
			throw new Error('校验失败')
		}
	}
}

// EXCEL时间格式化
tool.formatExcelDate = (numb, format = '/') => {
	const time = new Date((numb - 25567) * 24 * 3600000 - 5 * 60 * 1000 - 43 * 1000 - 24 * 3600000 - 8 * 3600000)
	time.setYear(time.getFullYear())
	const year = time.getFullYear() + ''
	const month = time.getMonth() + 1 + ''
	const date = time.getDate() + ''
	if (format && format.length === 1) {
		return year + format + month + format + date
	}
	return year + (month < 10 ? '0' + month : month) + (date < 10 ? '0' + date : date)
}
tool.numberToCurrencyNo = (value) => {
	if (!value) return '0' // 返回字符串 '0' 而不是数字 0
	// 四舍五入到小数点后两位，并转换为字符串
	const formattedValue = Number(value).toFixed(2)
	// 分割整数和小数部分
	const [intPart, floatPart] = formattedValue.split('.')

	// 对整数部分添加千分位分隔符
	const intPartFormat = intPart.replace(/(\d)(?=(?:\d{3})+$)/g, '$1,')

	if (floatPart) {
		return intPartFormat + '.' + floatPart
	} else {
		return intPartFormat
	}
}

tool.getCurrentQuarter = () => {
	let currentDate = new Date()
	let currentMonth = currentDate.getMonth() + 1 // 月份从0开始，需要加1
	if (currentMonth >= 1 && currentMonth <= 3) {
		return {
			lable: '第一季度',
			value: 1
		}
	} else if (currentMonth >= 4 && currentMonth <= 6) {
		return {
			lable: '第二季度',
			value: 2
		}
	} else if (currentMonth >= 7 && currentMonth <= 9) {
		return {
			lable: '第三季度',
			value: 3
		}
	} else if (currentMonth >= 10 && currentMonth <= 12) {
		return {
			lable: '第四季度',
			value: 4
		}
	}
}
// 下载网盘文件
const baseUrl = 'https://y2.hbjkjt.com'
tool.downloadFileById = (params) => {
	window.open(`${baseUrl}/api/webapp/pan/file/downloadFile?fileIds=${params}`)
}
//下载文件
tool.downloadEla = function (params) {
	let url = `${baseUrl}/api/webapp/pan/file/downloadFile?fileIds=${params}`
	let elA = document.createElement('a')
	elA.href = url
	elA.download = url
	elA.click()
	elA.remove()
}
tool.downloadBlob = function (url, fileName) {
	return new Promise((resolve, reject) => {
		fetch(url)
			.then((response) => {
				if (!response.ok) {
					throw new Error(`Failed to fetch the resource: ${response.status} ${response.statusText}`)
				}
				return response.blob()
			})
			.then((blob) => {
				const url = window.URL.createObjectURL(blob)
				const elA = document.createElement('a')
				elA.href = url
				elA.download = fileName
				elA.style.display = 'none'
				document.body.appendChild(elA)
				elA.click()
				document.body.removeChild(elA)
				window.URL.revokeObjectURL(url)
				resolve(true)
			})
			.catch((error) => {
				console.error('Error downloading file:', error)
				Swall('error', `下载失败`)
				reject(error)
			})
	})
}
tool.extractColorByName = (name) => {
	var temp = []
	temp.push('#')
	for (let index = 0; index < name.length; index++) {
		temp.push(parseInt(name[index].charCodeAt(0), 10).toString(16))
	}
	return temp.slice(0, 5).join('').slice(0, 4)
}
tool.isOfficeFile = (fileType) => {
	return ['doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'txt'].includes(fileType)
}

tool.isPdfFile = (fileType) => {
	return ['pdf'].includes(fileType)
}

tool.isImgFile = (fileType) => {
	return ['png', 'jpg', 'gif', 'jpeg', 'ico', 'svg', 'JPG', 'PNG'].includes(fileType)
}
tool.isImg = (filename) => {
	return ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'JPG', 'PNG'].includes(filename.split('.').pop())
}
tool.filterNodes = (nodes, name) => {
	return nodes.filter((node) => {
		if (node.name == name) {
			return true
		}
		// if (node.children) {
		// 	node.children = tool.filterNodes(node.children);
		// 	return node.children.length > 0;
		// }
		return false
	})
}
import html2canvas from 'html2canvas'
import SnowflakeId from 'snowflake-id'
import { ElMapExportTable } from 'table-excel'
import moment from 'moment'
import { export_json_to_excel } from '@/utils/export2Excel'

tool.uploadImgageByDiv = (divRef, fileName) => {
	function dataURItoBlob(dataURI) {
		// base64转buffer
		var byteString = atob(dataURI.split(',')[1])
		var mimeString = dataURI.split(',')[0].split(':')[1].split(';')[0]
		var ab = new ArrayBuffer(byteString.length)
		var ia = new Uint8Array(ab)
		for (var i = 0; i < byteString.length; i++) {
			ia[i] = byteString.charCodeAt(i)
		}
		return new Blob([ab], { type: mimeString })
	}

	return new Promise((resolve, reject) => {
		// 创建一个用于添加文字的元素
		const textElement = document.createElement('div')
		textElement.textContent = fileName // 设置文字内容
		textElement.style.position = 'absolute' // 绝对定位
		textElement.style.top = '50px' // 距离顶部50px
		textElement.style.left = '50px' // 距离左边50px
		textElement.style.color = 'black' // 文字颜色
		textElement.style.fontSize = '16px' // 字体大小
		textElement.style.fontFamily = 'Arial' // 字体类型
		// 将文字元素添加到divRef中
		divRef.appendChild(textElement)
		html2canvas(divRef, {
			useCORS: true, // 允许跨域
			scale: 6, // 生成海报的清晰度，默认是1，值越大清晰度越高
			windowWidth: 1938, // 生成海报的宽度，默认是px
			windowHeight: 924 // 生成海报的高度，默认是px
		}).then((canvas) => {
			// 从divRef中移除文字元素
			divRef.removeChild(textElement)
			const dataUrl = canvas.toDataURL('images/jpg')
			// 第一步：将dataUrl转换成Blob
			var fd = new FormData()
			var blob = dataURItoBlob(dataUrl)
			fd.append('file', blob, (fileName || Date.now()) + '.jpg')
			resolve(fd)
		})
	})
}

tool.getSummaries = (param, dataNames = []) => {
	const { columns, data } = param //columns是每列的信息，data是每行的信息
	const sums = []
	columns.forEach((column, index) => {
		if (index === 0) {
			sums[index] = '合计' //此处是在index=0的这一列显示为“合计”
			return
		}
		const values = data.map((item) => Number(item[column.property]))
		if (dataNames.includes(column.property)) {
			//官网是不为空的条件，我改成我想要的列，
			sums[index] = values
				.reduce((prev, curr) => {
					const value = Number(curr)
					if (!isNaN(value)) {
						return prev + curr
					} else {
						return prev
					}
				}, 0)
				.toFixed(2)
			sums[index]
		}
	})
	return sums //然后....sums就是我想要的结果了
}
tool.getThousandSum = (param, dataNames = [], sumTitle = '小计') => {
	const { columns, data } = param //columns是每列的信息，data是每行的信息
	const sums = []
	columns.forEach((column, index) => {
		if (index === 0) {
			sums[index] = sumTitle
			return
		}
		const values = data.map((item) => Number(item[column.property]))
		if (dataNames.includes(column.property)) {
			let temp = values.reduce((prev, curr) => {
				const value = Number(curr)
				if (!isNaN(value)) {
					return prev + curr
				} else {
					return prev
				}
			}, 0)
			sums[index] = column.property === 'page' ? temp : tool.intlNumberFormat(Number(temp.toFixed(2)))
		}
	})
	return sums
}
tool.checkIsFlowSubmit = () => {
	return tool.data.get('flowButtonType') == 'SUBMIT'
}
/**
 * 流程提交数据序列化和反序列化
 * @param data 流程提交数据
 * @param isSerialize 是否序列化
 * @param flwRelaunch 是否是重新提交
 * @returns {[]|*|{}|string|number[]|string}
 */

tool.serializeOrDeserialize = (data, isSerialize = true, flwRelaunch) => {
	console.log(data, 'serializeData')
	const snowflake = new SnowflakeId({
		mid: 42,
		offset: (2019 - 1970) * 31536000 * 1000
	})
	function serialize(data) {
		if (Array.isArray(data)) {
			if (data.length == 0) return null
			return JSON.stringify(data)
		} else if (data instanceof Object) {
			const result = {}
			for (const key in data) {
				result[key] = serialize(data[key])
			}
			return result
		} else {
			return data
		}
	}
	function deserialize(data) {
		// 检查数据是否为字符串
		if (typeof data === 'string') {
			// 尝试解析为JSON对象
			try {
				const objData = JSON.parse(data, (key, value, ctx) => {
					if (typeof value == 'number' && value > 1000000) {
						return ctx.source
					}
					return value
				})
				// 如果解析成功，并且结果为数组，则递归解析数组中的对象
				if (Array.isArray(objData)) {
					if (objData.length == 0) return []
					return objData.map((item) => deserialize(item))
				}
				// 如果是对象，则递归解析对象中的值
				if (objData instanceof Object) {
					const result = {}
					for (const key in objData) {
						result[key] = deserialize(objData[key])
					}
					return result
				}
				// 如果不是对象或数组，返回原始数据
				return data
			} catch (e) {
				// 如果解析失败，可能是逗号分隔的字符串，尝试按逗号分割
				return data
			}
		} else if (data instanceof Object) {
			if (Array.isArray(data)) {
				if (data.length == 0) return []
				return data.map((item) => deserialize(item))
			}
			// 如果是对象，递归解析
			const result = {}
			for (const key in data) {
				result[key] = deserialize(data[key])
				if (key == 'id' && data[key] && flwRelaunch && !data.orgId) {
					result[key] = snowflake.generate()
				}
			}
			return result
		} else {
			// 对于非字符串和非对象的数据，直接返回
			return data
		}
	}
	if (!isSerialize) {
		return deserialize(data)
	} else {
		// 否则，进行序列化
		return serialize(data)
	}
}
// 用于格式化excel数据，mapInfo是excel的列名和字段名的映射关系
// 例如：mapInfo = { '姓名': 'name', '性别': 'gender', '年龄': 'age','address', '备注': 'remark' }
tool.excelToJson = (results, mapInfo) => {
	let importList = []
	const res = results.map((obj) => {
		const newObj = {}
		const zhKeys = Object.keys(obj)

		zhKeys.forEach((zhkey) => {
			const enKey = mapInfo[zhkey]
			newObj[enKey] = obj[zhkey]

			if ([''].includes(enKey)) {
				newObj[enKey] = obj[zhkey] ? moment(new Date(tool.formatExcelDate(obj[zhkey]))).format('YYYY-MM-DD') : ''
			} else {
				newObj[enKey] = obj[zhkey]
			}
		})
		return newObj
	})
	importList = [...res].map((v) => {
		Object.keys(v).forEach((k) => {
			if (k == 'undefined') {
				delete v[k]
			}
		})
		return v
	})
	return importList
}
// 导出excel复杂表头
tool.exportExcel = (filename, tableId) => {
	var xlsxParam = { raw: true } // 导出的内容只做解析，不进行格式转换
	var table = document.querySelector('#' + tableId).cloneNode(true)
	var wb = XLSX.utils.table_to_book(table, xlsxParam)
	/* 获取二进制字符进行输出 */
	var wbout = XLSX.write(wb, {
		bookType: 'xlsx',
		bookSST: true,
		type: 'array'
	})
	try {
		FileSaver.saveAs(new Blob([wbout], { type: 'application/octet-stream' }), filename + '.xlsx')
	} catch (e) {
		if (typeof console !== 'undefined') {
		}
	}
	return wbout
}
/**
 * @description 数字格式化千分位及还原 isRest为true时还原
 * @param num
 * @param isRest
 * @returns {string}
 */
tool.intlNumberFormat = (num, isRest) => {
	if (isRest) return `${num}`.replace(/\$\s?|(,*)/g, '')
	num = parseFloat(num).toFixed(2)
	return `${num}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}
tool.isNullValid = (value) => {
	return value === 0 || (value != null && value !== undefined && value !== '' && value !== false)
}
tool.NumberFormat = (value, num = 2) => (tool.isNullValid(value) ? Number(Number(value).toFixed(num)) : '')
/**
 * @description el-table合并单元格公用计算方法
 * @param row 当前行数据
 * @param rowIndex 当前行索引
 * @param prop 行数据属性
 * @param tableData 表格数据
 * @returns {{colspan: number, rowspan: number}}
 */
tool.calculateRowspan = (row, rowIndex, prop, tableData) => {
	let countRowspan = 1 //用于合并计数多少单元格
	const prevRow = tableData[rowIndex - 1] //上一行数据
	let nextRow = tableData[rowIndex + 1] //下一行数据
	if (prevRow && prevRow[prop] === row[prop]) {
		return { rowspan: 0, colspan: 0 }
	} else {
		// 反之，则循环判断若下一行数据等于当前行数据，则当前行开始进行合并单元格
		while (nextRow && nextRow[prop] === row[prop]) {
			nextRow = tableData[++countRowspan + rowIndex]
		}
		if (countRowspan > 1) {
			return { rowspan: countRowspan, colspan: 1 }
		}
	}
}
/**
 * @description 导出表格excel
 * @param columns 表格列
 * @param tableData 表格数据
 * @param filename 导出文件名
 */
//格式化表头
function convertColumns(columns) {
	if (!columns || !Array.isArray(columns)) {
		return []
	}
	return columns.reduce((acc, column) => {
		if (!column || column.notExport === true) {
			return acc // 如果column不存在或者notExport为true，直接返回当前累积的结果acc
		}
		const newColumn = { ...column }
		if (newColumn.label) {
			newColumn.title = newColumn.label
			delete newColumn.label
		}
		if (newColumn.prop) {
			newColumn.dataIndex = newColumn.prop
			delete newColumn.prop
		}
		if (newColumn.child && newColumn.child.length > 0) {
			newColumn.child = convertColumns(newColumn.child)
		}
		acc.push(newColumn)
		return acc
	}, [])
}
tool.exportTabelExcel = (columns, tableData, filename) => {
	let columnExcel = columns.filter((item) => item.excelFmt)
	let excelList = []
	let tempData = [...tableData]
	excelList = tempData.map((item) => {
		let temp = {
			...item
		}
		if (columnExcel?.length > 0) {
			columnExcel.forEach((col) => {
				if (temp[col.prop]) temp[col.prop] = col.excelFmt(temp[col.prop])
			})
		}
		return temp
	})
	const Columuns = convertColumns(columns)
	let insParams = {
		column: Columuns,
		data: excelList,
		childrenKey: 'child'
	}
	if (filename) {
		const size = tool.flattenAndCount(columns)
		insParams.setInsertHeader = ({ sheetIndex }) => {
			return {
				cells: [
					{
						row: 0,
						col: 0,
						rowspan: 2,
						colspan: size,
						text: filename,
						style: {
							font: {
								size: 16, // 字体大小
								bold: true, // 字体加粗
								italic: true, // 字体倾斜
								color: { argb: 'FF000000' } // 字体颜色
							}
						}
					}
				]
			}
		}
	}
	const instance = new ElMapExportTable(insParams)
	let downName = filename || 'Excel-'
	instance.download(downName + moment().format('YYYYMMDD'))
}
tool.DownloadTemplate = (columns, filename) => {
	// 格式化表头
	const Columuns = convertColumns(columns)
	let insParams = {
		column: Columuns,
		data: [],
		childrenKey: 'child'
	}
	const instance = new ElMapExportTable(insParams)
	let downName = filename || 'Excel-' + moment().format('YYYYMMDD')
	instance.download(downName)
}
tool.doImport = (results, tempApi, mapObj) => {
	return new Promise(async (resolve) => {
		let importList = []
		const res = results.map((obj) => {
			const newObj = {}
			const zhKeys = Object.keys(obj)
			zhKeys.forEach((zhkey) => {
				const enKey = mapObj[zhkey]
				// if(当前的key是日期相关的，要额外处理)
				newObj[enKey] = obj[zhkey]
			})
			return newObj
		})
		importList = [...res].map((v) => {
			Object.keys(v).forEach((k) => {
				if (k == 'undefined') {
					delete v[k]
				}
			})
			return v
		})
		const ret = await tempApi.doImport({
			importList: importList.map((item) => {
				const updatedItem = { ...item }
				for (const key in updatedItem) {
					if (typeof updatedItem[key] === 'number' && !isNaN(updatedItem[key])) {
						updatedItem[key] = parseFloat(updatedItem[key].toFixed(2))
					}
				}
				return updatedItem
			})
		})
		if (ret.code == 200) {
			Swall('success', '导入成功')
			resolve()
		} else {
			Swall('error', ret.msg || '参数格式错误')
			resolve()
		}
	})
}
tool.DownloadTemplate2 = (mapInfo, filename) => {
	const tHeader = Object.keys(mapInfo)
	let downName = filename || '导入模板'
	export_json_to_excel({
		header: tHeader,
		data: [],
		filename: downName
	})
}
tool.flattenAndCount = (columns, childKey = 'child') => {
	let count = 0
	columns.forEach((column) => {
		if (column[childKey] && Array.isArray(column[childKey])) {
			count += tool.flattenAndCount(column[childKey]) // 递归计算子列
		} else {
			if (!column.notExport) count += 1 // 如果没有子列，则计数当前列
		}
	})
	return count
}
/**
 * @description 解析excel导入--result数据
 * @param result
 * @param headerRow 表头行数
 * @param titleRow 标题行数
 * @returns {*[]}
 */
tool.parsedExcelData = (result, headerRow = 1, titleRow = 0) => {
	let results = result
	if (titleRow) {
		results = results.slice(titleRow)
	}
	const header = results.slice(0, headerRow)
	const dataRaw = results.slice(headerRow)
	let temp = []
	if (headerRow > 1) {
		for (let j = headerRow - 1; j > 0; j--) {
			for (let i = 0; i < header[j].length; i++) {
				if (!header[j - 1][i]) {
					if (i == 0) {
						header[j - 1][i] = null
					} else {
						header[j - 1][i] = header[j - 1][i - 1]
					}
				}
			}
		}
	}
	for (let i = 0; i < header[0].length; i++) {
		for (let m = 0; m < headerRow; m++) {
			if (header[m][i]) {
				if (m == 0) {
					temp[i] = header[m][i].replaceAll(/[\r\n]/g, '')
				} else {
					temp[i] = `${temp[i]}-${header[m][i]}`.replace(/[\r\n]/g, '')
				}
			}
		}
	}
	let data = []
	dataRaw.forEach((item) => {
		if (item && item.length) {
			let obj = {}
			item.forEach((row, i) => {
				if (row || row == 0) {
					obj[temp[i]] = row
				}
			})
			data.push(obj)
		}
	})
	return data
}
tool.transferExcelData = (mapInfo, data) => {
	const res = data.map((obj) => {
		const newObj = {}
		const zhKeys = Object.keys(obj)
		zhKeys.forEach((zhkey) => {
			const enKey = mapInfo[zhkey]
			newObj[enKey] = obj[zhkey]
		})
		return newObj
	})
	const importList = [...res].map((v) => {
		Object.keys(v).forEach((k) => {
			if (k == 'undefined') {
				delete v[k]
			}
		})
		return v
	})
	return importList
}
tool.generatePDF = (ids, fileName, option = {}) => {
	const promises = ids.map((id, index) => {
		return new Promise((resolve, reject) => {
			const preId = document.querySelector(id)
			html2canvas(preId, option)
				.then((canvas) => {
					const imgData = canvas.toDataURL('image/png')
					resolve({ imgData, width: canvas.width, height: canvas.height })
				})
				.catch((error) => {
					console.error('打印失败:', error)
					reject(error)
				})
		})
	})
	return new Promise((resolve, reject) => {
		Promise.all(promises)
			.then((images) => {
				// 使用第一张图片的尺寸作为统一的页面尺寸
				const firstImage = images[0]
				const pdf = new jsPDF({
					orientation: 'landscape',
					unit: 'px',
					format: [firstImage.width, firstImage.height]
					// compress: true
				})
				images.forEach((image, index) => {
					if (index > 0) {
						pdf.addPage()
					}
					// pdf.addImage(image.imgData, 'PNG', 0, 0, image.width, image.height, undefined, 'FAST')
					pdf.addImage(image.imgData, 'PNG', 0, 0, image.width, image.height, undefined, 'MEDIUM')
				})
				// 保存并下载 PDF 文件
				pdf.save(`${fileName}.pdf`)
				resolve()
			})
			.catch((error) => {
				console.error('生成 PDF 文件时出错:', error)
				reject()
			})
	})
}

tool.arrayToObj = (arr) => {
	return typeof arr == 'object' && arr?.length ? JSON.stringify(arr) : arr
}

tool.objToArray = (str) => {
	return typeof str == 'string' && str ? JSON.parse(str) : str
}

// excel 导入
tool.doImport = (results, tempApi, mapObj, unitName, fieldName = 'importList') => {
	return new Promise(async (resolve) => {
		let importList = []
		const res = results.map((obj) => {
			const newObj = {}
			const zhKeys = Object.keys(obj)
			zhKeys.forEach((zhkey) => {
				const enKey = mapObj[zhkey]
				// if(当前的key是日期相关的，要额外处理)
				newObj[enKey] = obj[zhkey]
			})
			return newObj
		})
		importList = [...res].map((v) => {
			Object.keys(v).forEach((k) => {
				if (k == 'undefined') {
					delete v[k]
				}
			})
			return v
		})
		// 字段名使用变量，可是 importList  、 importData 两个字段
		const ret = await tempApi.doImport({
			[fieldName]: importList.map((item) => {
				const updatedItem = { ...item }
				for (const key in updatedItem) {
					if (typeof updatedItem[key] === 'number' && !isNaN(updatedItem[key])) {
						updatedItem[key] = parseFloat(updatedItem[key].toFixed(2))
					}
				}
				return updatedItem
			})
		})
		if (ret.code == 200) {
			Swall('success', '导入成功')
			resolve()
		} else {
			Swall('error', ret.msg || '参数格式错误')
			resolve()
		}
	})
}

tool.roundToFixed = (num, decimalPlaces = 2) => {
	const factor = 10 ** decimalPlaces
	return Math.round(num * factor) / factor
}

// 格式化数字 千分位 两位小数
tool.formatNumber = (value) => {
	// 格式化数字为两位小数显示
	if (value) {
		let temp = parseFloat(value).toFixed(2)
		temp = String(Number(temp))
		return temp.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
	}
}

// 数据转换千分位和还原
tool.setNumThousand = (num, isRest) => {
	if (isRest) return `${num}`.replace(/\$\s?|(,*)/g, '')
	return `${num}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

//分割千分位
tool.thousandBitSeparator = (num) => {
	num = parseFloat(num).toFixed(2)
	return `${num}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

export default tool
