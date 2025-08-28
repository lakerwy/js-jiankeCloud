import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/flwapp/flw/project/${url}`, ...arg)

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
	// 立项申请，重名校验
	checkName(data) {
		return request('checkName', data, 'get')
	},
	// 取70%，模糊匹配
	checkNameLike(data) {
		return request('checkNameLike', data, 'get')
	},
	pageList(data) {
		return request('pageList', data, 'get')
	},
}
