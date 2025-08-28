import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/emp/task/${url}`, ...arg)

export default {
	flwAdd(data) {
		return request('flwAdd', data, 'post')
	},
	flwEdit(data) {
		return request('flwEdit', data, 'post')
	},
	listByUserId(data) {
		return request('listByUserId', data, 'get')
	},
	page(data) {
		return request('page', data, 'get')
	},
	delete(data) {
		return request('delete', data, 'post')
	},
	check(data) {
		return request('check', data, 'get')
	}
}
