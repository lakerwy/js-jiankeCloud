import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/emp/list/${url}`, ...arg)

export default {
	add(data) {
		return request('add', data, 'post')
	},
	delete(data) {
		return request('delete', data, 'post')
	},
	page(data) {
		return request('page', data, 'get')
	},
	delFlag(data) {
		return request('delFlag', data, 'post')
	},
	// 评级人(单个|批量通用)
	setAssesUser(data) {
		return request('setAssesUser', data, 'post')
	},
}
