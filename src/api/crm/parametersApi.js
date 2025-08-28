import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/crm/parameters/${url}`, ...arg)

export default {
	page(data) {
		return request('page', data, 'get')
	},
	listPage(data) {
		return request('listPage', data, 'get')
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
	detailById(data) {
		return request('detailById', data, 'get')
	},

	detailByHetongId(data) {
		return request('detailByHetongId', data, 'get')
	}
}
