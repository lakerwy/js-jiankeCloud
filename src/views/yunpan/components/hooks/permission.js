// 使用位运算作为 Map
const RIGHT_NULL = 0 //无权限
const LIST = 1 //列表可见
const DOWNLOAD = 1 << 1 //下载
const CREATE = 1 << 2 //创建文件夹
const EDIT = 1 << 3 //编辑
const MOVE = 1 << 4 //移动
const DELETE = 1 << 5 //删除
const PREVIEW = 1 << 6 //预览
const UPLOAD = 1 << 7 //文件上传
const COPY = 1 << 8 //复制
const RENAME = 1 << 9 //重命名
const SHARE = 1 << 10 //共享
// const SHARE_LINK = 1 << 11 //生成外链（分享）
const CREATE_FILE = 1 << 12 //创建文件
const RIGHT_SET = 1 << 13 //权限设置
// 全部权限
const ALL_RIGHT =
	LIST |
	DOWNLOAD |
	CREATE |
	EDIT |
	MOVE |
	DELETE |
	UPLOAD |
	COPY |
	RENAME |
	PREVIEW |
	SHARE |
	// SHARE_LINK |
	CREATE_FILE |
	RIGHT_SET

// const permissionMap = [
//   { name: 'RIGHT_NULL', value: RIGHT_NULL },
//   { name: 'LIST', value: LIST },
//   { name: 'DOWNLOAD', value: DOWNLOAD },
//   { name: 'CREATE', value: CREATE },
//   { name: 'EDIT', value: EDIT },
//   { name: 'MOVE', value: MOVE },
//   { name: 'DELETE', value: DELETE },
//   { name: 'PREVIEW', value: PREVIEW },
//   { name: 'UPLOAD', value: UPLOAD },
//   { name: 'COPY', value: COPY },
//   { name: 'RENAME', value: RENAME },
//   { name: 'SHARE', value: SHARE },
//   { name: 'SHARE_LINK', value: SHARE_LINK },
//   { name: 'ALL_RIGHT', value: ALL_RIGHT }
// ]
export const permissionMap = {
	// RIGHT_NULL: RIGHT_NULL,
	LIST: LIST,
	DOWNLOAD: DOWNLOAD,
	CREATE: CREATE,
	EDIT: EDIT,
	MOVE: MOVE,
	DELETE: DELETE,
	PREVIEW: PREVIEW,
	UPLOAD: UPLOAD,
	COPY: COPY,
	RENAME: RENAME,
	SHARE: SHARE,
	// SHARE_LINK: SHARE_LINK,
	CREATE_FILE,
	RIGHT_SET,
	ALL_RIGHT: ALL_RIGHT
}
// 传入一个code值； 4050； 4050=> 01101010 匹配权限
export const getPermission = (permissionCode) => {
	const resultObj = Object.keys(permissionMap).reduce((result, key) => {
		result[key] = (permissionCode & permissionMap[key]) === permissionMap[key]
		return result
	}, {})
	resultObj.RIGHT_NULL = permissionCode === RIGHT_NULL ? true : false
	return resultObj
}

const permission = {
	LIST: '列表可见',
	DOWNLOAD: '下载',
	PREVIEW: '预览',
	COPY: '复制',

	CREATE: '创建文件夹',
	CREATE_FILE: '创建文件',
	EDIT: '编辑',
	MOVE: '移动',
	DELETE: '删除',
	UPLOAD: '文件上传',
	RENAME: '重命名',
	// SHARE_LINK: '生成外链（分享）',

	SHARE: '共享',
	RIGHT_SET: '权限设置'
}
const Permission = {
	查看: {
		LIST: '列表可见',
		DOWNLOAD: '下载',
		PREVIEW: '预览',
		COPY: '复制'
	},
	修改: {
		CREATE: '创建文件夹',
		CREATE_FILE: '创建文件',
		EDIT: '编辑',
		MOVE: '移动',
		DELETE: '删除',
		UPLOAD: '文件上传',
		RENAME: '重命名'
		// SHARE_LINK: '生成外链（分享）',
	},
	管理: {
		SHARE: '共享',
		RIGHT_SET: '权限设置'
	}
}
export function permissionTableAttributeName(type) {
	let pes = permission
	if (type == 'together') {
		pes = {
			LIST: '列表可见',
			DOWNLOAD: '下载',
			EDIT: '编辑',
			PREVIEW: '预览'
		}
	}
	let TableAttributeName = Object.keys(pes).map((key) => ({
		label: permission[key],
		value: permissionMap[key],
		name: key
	}))
	console.log(TableAttributeName)

	return TableAttributeName
}

export function permissionCodeSetBinary(num) {
	const binaryString = Number(num).toString(2) // 将数字转换为二进制字符串
	const onesArray = [] // 用于存储 1 所对应的数字的数组

	// 遍历二进制字符串，将对应的位置存入数组
	for (let i = 0; i < binaryString.length; i++) {
		if (binaryString[i] === '1') {
			onesArray.push(Math.pow(2, binaryString.length - 1 - i)) // 计算 2 的指数次幂
		}
	}
	return onesArray // 返回数组
}

export function arrSetPermessionCode(arr) {
	if (arr) {
		let result = 0
		arr.forEach((item) => {
			result = result | item
		})
		return result
	} else {
		return 0
	}
}

export function permissionTableAttributeTableName(type) {
	let pes = Permission
	if (type == 'together') {
		pes = {
			LIST: '列表可见',
			DOWNLOAD: '下载',
			EDIT: '编辑',
			PREVIEW: '预览'
		}
	}

	let TableAttributeName = []
	Object.keys(pes).forEach((item, index) => {
		let indexChange = index
		Object.keys(pes[item]).forEach((itemValue, itemIndex) => {
			TableAttributeName.push({
				title: item,
				label: itemValue,
				type: 'permission',
				colSpan: indexChange !== 'done' ? Object.keys(pes[item]).length : 0,
				dataIndex: itemValue,
				width: 80
			})
			indexChange = 'done'
		})
	})

	return TableAttributeName
}
