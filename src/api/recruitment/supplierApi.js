import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/procureapp/bp/supplier/${url}`, ...arg)
// 会议室
export default {
	page(data) {
		return request('page', data, 'post')
	},
	searchPage(reqUrl, data) {
		return request(reqUrl, data, 'post')
	},
	add(data) {
		return request('add', data, 'post')
	},
	// 编辑黑名单
	blackEdit(data) {
		return request('blackEdit', data, 'post')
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
	getCompanyName(data) {
		return request('getCompanyName', data, 'post')
	},
}
