import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/hr/sub/filing/${url}`, ...arg)
// 分包单位备案
export default {
	page(data) {
		return request('list', data, 'get')
	},
	listAll(data) {
		return request('listAll', data, 'get')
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
	// 分包单位名称校验
	check(data) {
		return request('check', data, 'post')
	},
	// 导入
	importData(data) {
		return request('importData', data, 'post')
	}
}
