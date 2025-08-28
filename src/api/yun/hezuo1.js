import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/ins/library/${url}`, ...arg)
const requestIns = (url, ...arg) => baseRequest(`/api/bizapp/biz/ins/record/${url}`, ...arg)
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
	pageIns(data) {
		return requestIns('page', data, 'get')
	},
	addIns(data) {
		return requestIns('add', data, 'post')
	},
	editIns(data) {
		return requestIns('edit', data, 'post')
	},
	deleteIns(data) {
		return requestIns('delete', data, 'post')
	},
	detailIns(data) {
		return requestIns('detail', data, 'get')
	}
}
