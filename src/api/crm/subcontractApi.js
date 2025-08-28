import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/crm/subcontract/${url}`, ...arg)
const requestSupplier = (url, ...arg) => baseRequest(`/api/bizapp/biz/procure/supplier/${url}`, ...arg)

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
		return request('detailById', data, 'get')
	},
	limitPage(data) {
		return request('limitPage', data, 'get')
	},
	pageSupplier(data) {
		return requestSupplier('page', data, 'get')
	},
	checkSecondName(data) {
		return request('checkSecondName', data, 'get')
	}
}
