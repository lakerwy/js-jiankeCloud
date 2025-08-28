import request from '@/utils/requestWebapp'
import qs from 'qs'

// 列表
export function getCtmList(params) {
	return request({
		url: '/api/net/api/car/ctm/library/GetCtmLibraryPageList',
		method: 'get',
		paramsSerializer: {
			serialize: function (params) {
				return qs.stringify(params, { arrayFormat: 'repeat' })
			}
		},
		params
	})
}

// 详情
export function getCtmDetail(params) {
	return request({
		url: '/api/net/api/car/ctm/library/GetCtmLibraryDetail',
		method: 'get',
		params
	})
}

// 新增企业信息
export function addCtmLibrary(data) {
	return request({
		url: '/api/net/api/car/ctm/library/AddCtmLibrary',
		method: 'post',
		data
	})
}

// 更新企业信息
export function updateCtmWithLink(data) {
	return request({
		url: '/api/net/api/car/ctm/library/UpdateCtmLibraryWithLinkMan',
		method: 'post',
		data
	})
}

// 删除企业信息
export function deleteCtmLibrary(data) {
	return request({
		url: '/api/net/api/car/ctm/library/DeleteCtmLibrary',
		method: 'post',
		data
	})
}

// 更新企业信息和联络人
export function updateCtmLibrary(data) {
	return request({
		url: '/api/net/api/car/ctm/library/UpdateCtmLibrary',
		method: 'post',
		data
	})
}

// 新增联络人
export function addCtmLink(data) {
	return request({
		url: '/api/net/api/car/ctm/library/AddCtmLinkMan',
		method: 'post',
		data
	})
}

// 更新联络人
export function updateCtmLink(data) {
	return request({
		url: '/api/net/api/car/ctm/library/UpdateCtmLinkMan',
		method: 'post',
		data
	})
}

// 删除联络人
export function deleteCtmLink(data) {
	return request({
		url: '/api/net/api/car/ctm/library/DeleteCtmLinkMan',
		method: 'post',
		data
	})
}

// 拜访记录列表
export function getVisitRecordList(params) {
	return request({
		url: '/api/net/api/car/ctm/library/GetCtmVisitRecordList',
		method: 'get',
		params
	})
}

// 拜访记录详情
export function getVisitRecord(params) {
	return request({
		url: '/api/net/api/car/ctm/library/GetCtmVisitRecord',
		method: 'get',
		params
	})
}

// 添加拜访
export function addVisitRecord(data) {
	return request({
		url: '/api/net/api/car/ctm/library/AddCtmVisitRecord',
		method: 'post',
		data
	})
}

// 更新拜访
export function updateVisitRecord(data) {
	return request({
		url: '/api/net/api/car/ctm/library/UpdateCtmVisitRecord',
		method: 'post',
		data
	})
}

// 删除拜访
export function deleteVisitRecord(data) {
	return request({
		url: '/api/net/api/car/ctm/library/DeleteCtmVisitRecord',
		method: 'post',
		data
	})
}
