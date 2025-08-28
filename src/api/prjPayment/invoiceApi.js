import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/invoice/sale/${url}`, ...arg)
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
	getTopLjInfo(data) {
		return request('getTopLjInfo', data, 'get')
	},
	billPage(data) {
		return request('billPage', data, 'get')
	},
	saleBillPage(data) {
		return request('saleBillPage', data, 'get')
	},
	getTotal(data) {
		return request('getTotal', data, 'get')
	}
}
