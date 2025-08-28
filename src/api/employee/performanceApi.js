import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/emp/performance/${url}`, ...arg)

export default {
	add(data) {
		return request('add', data, 'post')
	},
	edit(data) {
		return request('edit', data, 'post')
	},
	pageList(data) {
		return request('pageList', data, 'get')
	},
	update(data) {
		return request('update', data, 'post')
	},
	check(data) {
		return request('check', data, 'get')
	}
}
