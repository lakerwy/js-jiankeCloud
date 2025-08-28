import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/regDertDataFlow/${url}`, ...arg)

const requestFlw = (url, ...arg) => baseRequest(`/api/webapp/sys/regCertData/${url}`, ...arg)

export default {
	page(data) {
		return request('page', data, 'get')
	},
	start(data) {
		return request('start', data, 'post')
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

	// 注册补贴前置接口
	alwAndCertData(data) {
		return requestFlw('alwAndCertData', data, 'get')
	}
}
