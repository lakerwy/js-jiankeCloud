import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/emp/taskFlw/${url}`, ...arg)

export default {
	page(data) {
		return request('page', data, 'get')
	},
	delete(data) {
		return request('delete', data, 'post')
	},
	total(data) {
		return request('total', data, 'get')
	},
	del(data) {
		return request('del', data, 'post')
	}
}
