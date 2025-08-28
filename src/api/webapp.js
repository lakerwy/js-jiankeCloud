import request from '@/utils/requestWebapp'

export function orgTreeSelector() {
	return request({
		url: '/api/webapp/sys/user/orgTreeSelector',
		method: 'get'
	})
}

export function userAll() {
	return request({
		url: '/api/webapp/sys/center/user/all',
		method: 'get'
	})
}

export function orgAll() {
	return request({
		url: '/api/webapp/sys/center/org/all',
		method: 'get'
	})
}

// 部门详情：主管 id
export function orgDetail(params) {
	return request({
		url: '/api/webapp/sys/center/org/detail',
		method: 'get',
		params
	})
}

// 钉钉 id 字典
export function getDingdings() {
	return request({
		url: '/api/webapp/sys/third/getAllDingDingIds',
		method: 'get'
	})
}

export function getUserDetail(data) {
	return request({
		url: '/api/webapp/sys/user/detail',
		method: 'get',
		params: data
	})
}

export function getUserDetail1(id) {
	return request({
		url: `/api/webapp/sys/user/detail?id=${id}`,
		method: 'get'
	})
}

// 获取 EPC 角色
export function getEpcRole(data) {
	return request({
		url: '/api/webapp/sys/third/getEpcRole',
		method: 'get',
		params: data
	})
}

export function getSystemRoles(data) {
	return request({
		url: '/api/webapp/sys/user/getSystemRoles',
		method: 'get',
		params: data
	})
}

// 同步建科人员到EPC
export function putUserToEpc(data) {
	return request({
		url: '/api/webapp/sys/third/putUserToEpc',
		method: 'post',
		data: data
	})
}

// 获取报销科目列表
export function getDictList(data) {
	return request({
		url: '/api/webapp/dev/exp/getDictList',
		method: 'get',
		params: data
	})
}

// 同步 - 钉钉 - 组织架构
export function dingTalkSync(data) {
	return request({
		url: '/api/webapp/sys/dingTalk/sync',
		method: 'post',
		params: data
	})
}

// 考勤数据（异步处理）
export function syncAttendAsync(data) {
	return request({
		url: '/api/webapp/sys/dingTalk/syncAttendAsync',
		method: 'post',
		data: data
		// headers: {
		// 	'Content-Type': 'multipart/form-data'
		// }
	})
}

// 考勤同步状态
export function syncAttendStatus() {
	return request({
		url: '/api/webapp/sys/dingTalk/syncAttendStatus',
		method: 'post'
	})
}

// 根据前缀清理redis缓存
export function removeKeys(data) {
	return request({
		url: '/api/webapp/dev/dict/redis/removeKeys',
		method: 'post',
		params: data
	})
}

// 获取操作日志
export function getLogPage(data) {
	return request({
		url: '/api/webapp/dev/operationLog/page',
		method: 'get',
		params: data
	})
}

// 发送站内信和钉钉提醒
export function sendMsg(data) {
	return request({
		url: '/api/webapp/sys/sendMsg',
		method: 'post',
		data: data
	})
}

// 云片短信
export function sendYunPian(data) {
	return request({
		url: '/api/webapp/dev/sms/sendYunPian',
		method: 'post',
		data: data
	})
}

export function sendYunPianRetrun(data) {
	return request({
		url: '/api/webapp/dev/sms/sendYunPianRetrun',
		method: 'post',
		data: data
	})
}

export function getPagePhoneCode(data) {
	return request({
		url: '/api/webapp/dev/sms/redis/getPagePhoneCode',
		method: 'get',
		params: data
	})
}
