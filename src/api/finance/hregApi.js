import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/hr/hReg/${url}`, ...arg)

// 招待事项登记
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
		return request('delete', data, 'post')
	},
	detail(data) {
		return request('detail', data, 'get')
	},
	// 招待事项登记分页
	pageList(data) {
		return request('pageList', data, 'get')
	}
}
