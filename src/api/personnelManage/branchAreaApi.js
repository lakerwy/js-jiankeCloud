import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/hr/branchRating/area/${url}`, ...arg)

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
	getBranchList(data) {
		return request('getBranchList', data, 'get')
	},
	getList(data) {
		return request('getList', data, 'get')
	},
	doImport(data) {
		return request('doImport', data, 'post')
	},
	getByBranch(data) {
		return request('getByBranch', data, 'get')
	}
}
