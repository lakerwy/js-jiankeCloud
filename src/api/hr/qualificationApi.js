import { baseRequest } from '@/utils/requestWebapp'
import qs from 'qs'
const request = (url, ...arg) => baseRequest(`/api/webapp/sys/hr/cert/manage/${url}`, ...arg)
const requestPerson = (url, ...arg) => baseRequest(`/api/webapp/sys/hr/person/${url}`, ...arg)

export default {
	page(data) {
		return request('page', data, 'get')
	},
	delete(data) {
		return request('delete', data, 'post')
	},
	edit(data) {
		return request('edit', data, 'post')
	},
	add(data) {
		return request('add', data, 'post')
	},
	detail(data) {
		return request('detail', data, 'get')
	},
	list(data) {
		return requestPerson('list', data, 'get')
	},
	searchPage(data) {
		return request('searchPage', data, 'post')
	},
	searchDetail(data) {
		return request('searchDetail', data, 'get')
	},
	titleTotal(data) {
		return request('titleTotal', data, 'get')
	}
}
