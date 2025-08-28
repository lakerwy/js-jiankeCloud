import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/hr/salary/standard/${url}`, ...arg)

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
	copy(data) {
		return request('copy', data, 'post')
	},
	personnelList(data) {
		return request('personnelList', data, 'get')
	},
	listByYearMonth(data) {
		return request('listByYearMonth', data, 'get')
	},
	threePageList(data) {
		return request('threePageList', data, 'get')
	},
	updateField(data) {
		return request('updateField', data, 'post')
	},
	importUpdate(data) {
		return request('importUpdate', data, 'post')
	},
	doUpdate(data) {
		return request('doUpdate', data, 'post')
	},
	personnelList(data) {
		return request('personnelList', data, 'get')
	}
}
