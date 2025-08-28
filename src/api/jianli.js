import request from '@/utils/requestWebapp'
import { baseRequest } from '@/utils/requestWebapp'

const requestFn = (url, ...arg) => baseRequest(`/api/bizapp/biz/sys/resume/${url}`, ...arg)

import qs from 'qs'

class jianliHttp {
	static getResumePageList(data) {
		return requestFn('getResumePageList', data, 'get')
	}
	static delete(data) {
		return requestFn('delete', data, 'post')
	}
	static getResumeDetail(id) {
		return requestFn('getResumeDetail', id, 'get')
	}
	static doResumeAction(data) {
		return requestFn('doResumeAction', data, 'post')
	}
	static doResumeActionBatch(data) {
		return requestFn('doResumeActionBatch', data, 'post')
	}
	static assignDepts(data) {
		return requestFn('assignDepts', data, 'post')
	}
	static getResumes(data) {
		return requestFn('getResumesByUserId', data, 'get')
	}
	static cancelAssignDepts(data) {
		return requestFn('cancelAssignDepts', data, 'post')
	}
	static getReportView(data) {
		return requestFn('getReportView', data, 'get')
	}
	static getResumeTotalView(data) {
		return requestFn('getResumeTotalView', data, 'get')
	}
	static getResumeReportPage(data) {
		return requestFn('getResumeReportPage', data, 'get')
	}
}
export { jianliHttp }

// 简历列表
export function getResumePageList(params) {
	return request({
		url: '/api/net/api/sys/resume/GetResumePageList',
		method: 'get',
		// serialize: (params) => {
		//   return qs.stringify(params, { arrayFormat: 'repeat' })
		// },
		paramsSerializer: {
			serialize: function (params) {
				return qs.stringify(params, { arrayFormat: 'repeat' })
			}
		},
		params
	})
}

// 简历详情
export function getResumeDetail(id) {
	return request({
		url: '/api/net/api/sys/resume/GetResumeDetail?id=' + id,
		method: 'get'
	})
}

export function doResumeAction(data) {
	return request({
		url: '/api/net/api/sys/resume/DoResumeAction',
		method: 'post',
		data
	})
}

export function doResumeActionBatch(data) {
	return request({
		url: '/api/net/api/sys/resume/DoResumeActionBatch',
		method: 'post',
		data: data
	})
}

// 推送给部门
export function resumeAssignDepts(data) {
	return request({
		url: '/api/net/api/sys/resume/AssignDepts',
		method: 'post',
		data: data
	})
}

// 推送给部门 - 取消
export function resumeAssignDeptsCancel(data) {
	return request({
		url: '/api/net/api/sys/resume/CancelAssignDepts',
		method: 'post',
		data: data
	})
}

// 获取推送简历
export function getResumes(data) {
	return request({
		url: '/api/net/api/sys/resume/GetResumesByUserId',
		method: 'get',
		paramsSerializer: {
			serialize: function (params) {
				return qs.stringify(params, { arrayFormat: 'repeat' })
			}
		},
		params: data
	})
}

// 简历部门意见
export function deptsComments(data) {
	return request({
		url: '/api/net/api/sys/resume/DoDeptsComments',
		method: 'post',
		data: data
	})
}

// 简历字典
export function getResumeDict(data) {
	return request({
		url: '/api/bizapp/biz/sys/dict/getAllDictKeyVale',
		method: 'get',
		params: data
	})
}

// 字典部分
export function InsertDict(data) {
	return request({
		url: '/api/bizapp/biz/sys/dict/insertDict',
		method: 'post',
		data
	})
}
export function UpdateDict(data) {
	return request({
		url: '/api/bizapp/biz/sys/dict/updateDict',
		method: 'post',
		data
	})
}
export function GetDictByType(params) {
	return request({
		url: '/api/bizapp/biz/sys/dict/getDictByType',
		method: 'get',
		params
	})
}
export function GetAllDictKeyVale(params) {
	return request({
		url: '/api/bizapp/biz/sys/dict/getAllDictKeyVale',
		method: 'get',
		params
	})
}
// 报表部分
export function GetReportView(params) {
	return request({
		url: '/api/net/api/sys/resume/GetReportView',
		method: 'get',
		params
	})
}
export function GetResumeTotalView(params) {
	return request({
		url: '/api/net/api/sys/resume/GetResumeTotalView',
		method: 'get',
		params
	})
}
export function GetResumeReportPage(params) {
	return request({
		url: '/api/net/api/sys/resume/GetResumeReportPage',
		method: 'get',
		params
	})
}
