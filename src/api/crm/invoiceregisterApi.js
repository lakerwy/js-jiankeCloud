import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/crm/invoiceregister/${url}`, ...arg)

export default {
	page(data) {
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
		return request('detailById', data, 'get')
	}
}
