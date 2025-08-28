import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/budget/orgData/${url}`, ...arg)

//  各单位预算数据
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
	// 导入各单位预算数据（含校验）
	doImport(data) {
		return request('doImport', data, 'post')
	}
}
