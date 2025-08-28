import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/dev/userRelation/${url}`, ...arg)

// epc 环境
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
	myServer(data) {
		return request('myServer', data, 'get')
	},
	// 获取项目的设置人员
	getListRoleKey(data) {
		return request('getListRoleKey', data, 'get')
	},
	// 用户同步
	syncUser(data) {
		return request('syncUser', data, 'post')
	}
}
