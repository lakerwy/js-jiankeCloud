import request from '@/utils/requestWebapp'
// 图审专业管理
export function getMajorListPage(params) {
	return request({
		url: '/api/bizapp/biz/crm/major/listPage',
		method: 'get',
		params
	})
}

export function getMajorDetail(params) {
	return request({
		url: '/api/bizapp/biz/crm/major/detail',
		method: 'get',
		params
	})
}

export function addMajor(data) {
	return request({
		url: '/api/bizapp/biz/crm/major/add',
		method: 'post',
		data
	})
}

export function updateMajor(data) {
	return request({
		url: '/api/bizapp/biz/crm/major/edit',
		method: 'post',
		data
	})
}

export function deleteMajor(data) {
	return request({
		url: '/api/bizapp/biz/crm/major/delete',
		method: 'post',
		data
	})
}

// 校审记录单页
// 校审主表详情
export function getAuditInfo(params) {
	return request({
		url: '/api/bizapp/biz/AuditLists/info',
		method: 'get',
		params
	})
}

export function getAuditDetails(params) {
	return request({
		url: '/api/bizapp/biz/AuditLists/detail',
		method: 'get',
		params
	})
}

// 校审主表编辑
export function updateAuditLists(data) {
	return request({
		url: '/api/bizapp/biz/AuditLists/edit',
		method: 'post',
		data
	})
}

// 校审记录列表
export function getAuditListsDetails(params) {
	return request({
		url: '/api/bizapp/biz/AuditListsDetails/page',
		method: 'get',
		params
	})
}

export function addAuditListsDetails(data) {
	return request({
		url: '/api/bizapp/biz/AuditListsDetails/add',
		method: 'post',
		data
	})
}

export function updateAuditListsDetails(data) {
	return request({
		url: '/api/bizapp/biz/AuditListsDetails/edit',
		method: 'post',
		data
	})
}

export function updateAuditListsDetailsNotoken(data) {
	return request({
		url: '/api/bizapp/biz/AuditListsDetails/editNoToken',
		method: 'post',
		data
	})
}

export function deleteAuditListsDetails(data) {
	return request({
		url: '/api/bizapp/biz/AuditListsDetails/delete',
		method: 'post',
		data
	})
}

// 校审单页 code
export function getAuditCode(params) {
	return request({
		url: '/api/bizapp/biz/AuditLists/getCode',
		method: 'get',
		params
	})
}

// 流程当前节点是否为发起人
export function getInstance(params) {
	return request({
		url: '/api/flwapp/flw/process/getInstance',
		method: 'get',
		params
	})
}

// 校审主表详情
export function getInfoChat(params) {
	return request({
		url: '/api/bizapp/biz/AuditLists/infoChat',
		method: 'get',
		params
	})
}
export function addChat(data) {
	return request({
		url: '/api/bizapp/biz/AuditListsDetails/addChat',
		method: 'post',
		data
	})
}
