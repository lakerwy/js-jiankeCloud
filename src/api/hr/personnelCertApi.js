import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/hr/cert/use/${url}`, ...arg)

export default {
	page(data) {
		return request('page', data, 'get')
	},
	delete(data) {
		return request('delete', data, 'post')
	},
	edit(data) {
		return request('edit', data, 'post')
	},
	add(data) {
		return request('add', data, 'post')
	},
	detail(data) {
		return request('detail', data, 'get')
	},
	userList(data) {
		return request('userList', data, 'get')
	},
	updateUserInfo(data) {
		return request('updateUserInfo', data, 'post')
	},
}
