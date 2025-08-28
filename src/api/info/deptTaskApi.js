import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/task/${url}`, ...arg)

export default {
	page(data) {
		return request('page', data, 'get')
	},
	flwAdd(data) {
		return request('flwAdd', data, 'post')
	},
	add(data) {
		return request('add', data, 'post')
	},
	edit(data) {
		return request('flwEdit', data, 'post')
	},
	delete(data) {
		return request('delete', data)
	},
	detail(data) {
		return request('detail', data, 'get')
	},
	update(data) {
		return request('update', data, 'post')
	}
}
