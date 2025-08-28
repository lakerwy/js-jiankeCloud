import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/budget/operating/${url}`, ...arg)

//  经营数据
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
	// 导入经营数据（含校验）
	doImport(data) {
		return request('doImport', data, 'post')
	}
}
