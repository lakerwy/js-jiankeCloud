import request from '@/utils/request'
import requestFile from '@/utils/requestWebapp'

export function imgUpload(data) {
	return request({
		url: '/api/attach/newUploadAttach',
		method: 'post',
		data: data
	})
}
export function getFileById(params) {
	return requestFile({
		url: '/api/webapp/pan/attachment/info',
		// url: '/api/webapp/dev/attachment/info',
		method: 'get',
		params
	})
}
export function handelUpload(data) {
	return requestFile({
		url: '/api/webapp/dev/attachment/fileUpload',
		method: 'post',
		headers: {
			'Content-Type': 'multipart/form-data'
		},
		data
	})
}

// 文件上传
export function uploadMultiple(data) {
	return requestFile({
		url: '/api/webapp/dev/attachment/fileUpload',
		method: 'post',
		data
	})
}

export function dowLoad(params) {
	return requestFile({
		url: '/api/webapp/attachment/dowLoad',
		method: 'get',
		params
	})
}
export function uploadPackage(data) {
	return request({
		url: '/api/webapp/dev/deployConf/uploadPackage',
		method: 'post',
		data
	})
}
