import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/invoice/prj/refund/${url}`, ...arg)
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
	importRefund(data) {
		return request('importRefund', data, 'post')
	},
	doImport(data) {
		return request('doImport', data, 'post')
	}
}
