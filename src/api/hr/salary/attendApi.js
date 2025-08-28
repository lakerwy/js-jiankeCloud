import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/hr/salary/attend/${url}`, ...arg)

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
	},
	empAttend(data) {
		return request('empAttend', data, 'get')
	}
}
