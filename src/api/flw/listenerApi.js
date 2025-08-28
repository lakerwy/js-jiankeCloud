import { baseRequest } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/api/flwapp/flw/listener/${url}`, ...arg)

export default {
	// 获取监听器类分页
	listenerPage(data) {
		return request('page', data, 'get')
	},
	editListener(data) {
		return request('edit', data, 'post')
	}
}
