import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/crm/hetong/${url}`, ...arg)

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
	checkName(data) {
		return request('checkName', data, 'get')
	},
	limitPage(data) {
		return request('limitPage', data, 'get')
	},
	getHtAmount(data) {
		return request('getHtAmount', data, 'get')
	},
	statistic(data) {
		return request('statistic', data, 'get')
	}
}
