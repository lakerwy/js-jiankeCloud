import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/prj/fin/pdt/${url}`, ...arg)
const requestFin = (url, ...arg) => baseRequest(`/api/bizapp/biz/prj/fin/${url}`, ...arg)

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
	doImport(data) {
		return request('doImport', data, 'post')
	},
	pageTotal(data) {
		return request('pageTotal', data, 'get')
	},
	pageList(data) {
		return requestFin('pageList', data, 'get')
	}
}
