import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/biz/seal/${url}`, ...arg)

export default {
	// 获取群杰所有印章信息
	queryAllSealBase(data) {
		return request('getSealBaseList', data, 'get')
	},
	// 获取云玺所有印章信息
	getSealApplyList(data) {
		return request('getSealApplyList', data, 'get')
	},
	sealAuthorize(data) {
		return request('sealAuthorize', data, 'post')
	}
}
