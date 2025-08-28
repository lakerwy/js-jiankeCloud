import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/visit/${url}`, ...arg)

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

	// 外访总结
	summary(data) {
		return request('summary', data, 'post')
	},
	// 抄送总结
	sendVisitMsg(data) {
		return request('sendVisitMsg', data, 'get')
	}
}
