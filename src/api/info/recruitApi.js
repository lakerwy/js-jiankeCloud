import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/recruit/plan/${url}`, ...arg)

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
	flwEdit(data) {
		return request('flwEdit', data, 'post')
	},
	edit(data) {
		return request('edit', data, 'post')
	},
	delete(data) {
		return request('delete', data)
	},
	detail(data) {
		return request('detail', data, 'get')
	},
	update(data) {
		return request('update', data, 'post')
	},
	planSelect(data) {
		return request('planSelect', data, 'get')
	}
}
