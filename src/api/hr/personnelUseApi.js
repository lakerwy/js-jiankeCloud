import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/hr/cert/use/apply/${url}`, ...arg)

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
	useList(data) {
		return request('useList', data, 'get')
	},
	zzbCheck(data) {
		return request('zzbCheck', data, 'post')
	},
	rzCheck(data) {
		return request('rzCheck', data, 'post')
	}
}
