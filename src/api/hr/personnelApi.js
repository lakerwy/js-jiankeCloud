import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/personnel/${url}`, ...arg)

export default {
	page(data) {
		return request('pageList', data, 'get')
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
	info(data) {
		return request('info', data, 'get')
	},
	infoList(data) {
		return request('infoList', data, 'get')
	},
	pageAll(data) {
		return request('page', data, 'get')
	},
	resumeList(data) {
		return request('resumeList', data, 'get')
	}
}
