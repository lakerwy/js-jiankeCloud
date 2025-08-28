import { baseRequest } from '@/utils/requestWebapp'

// 投标决策
const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/bid/decision/${url}`, ...arg)
export default {
	page(data) {
		return request('page', data, 'get')
	},
	add(data) {
		return request('add', data, 'post')
	},
	edit(data) {
		return request('edit', data, 'post')
	},
	delete(data) {
		return request('delete', data)
	},
	detail(data) {
		return request('detail', data, 'get')
	}
}
