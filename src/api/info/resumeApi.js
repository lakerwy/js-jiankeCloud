import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/recruit/resume/${url}`, ...arg)

export default {
	page(data) {
		return request('page', data, 'get')
	},
	flwAdd(data) {
		return request('flwAdd', data, 'post')
	},
	addAuto(data) {
		return request('addAuto', data, 'post')
	},
	flwEdit(data) {
		return request('flwEdit', data, 'post')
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
	update(data) {
		return request('update', data, 'post')
	},
	registerSave(data) {
		return request('registerSave', data, 'post')
	},
	registerDetail(data) {
		return request('registerDetail', data, 'get')
	},
	channelTotal(data) {
		return request('channelTotal', data, 'get')
	},
	refuse(data) {
		return request('refuse', data, 'post')
	}
}
