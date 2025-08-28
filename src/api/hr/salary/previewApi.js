import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/hr/salary/preview/${url}`, ...arg)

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
	delByMonth(data) {
		return request('delByMonth', data, 'post')
	},
	autoGZSure(data) {
		return request('autoGZSure', data, 'post')
	},
	updateField(data) {
		return request('updateField', data, 'post')
	},
	archiveGZ(data) {
		return request('archiveGZ', data, 'post')
	}
}
