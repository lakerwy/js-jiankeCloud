import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/orgPerf/funDept/${url}`, ...arg)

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
	editPart(data) {
		return request('editPart', data, 'post')
	},
	getByCondition(data) {
		return request('getByCondition', data, 'get')
	},
	editOwner(data) {
		return request('editOwner', data, 'post')
	}
}
