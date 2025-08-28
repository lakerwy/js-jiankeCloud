import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/hr/salary/${url}`, ...arg)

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
	prePageList(data) {
		return request('prePageList', data, 'get')
	},
	empSalary(data) {
		return request('empSalary', data, 'get')
	},
	updateField(data) {
		return request('updateField', data, 'post')
	},
	total(data) {
		return request('total', data, 'get')
	}
}
