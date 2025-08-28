import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/hr/branchRating/fill/${url}`, ...arg)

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
	getQuarterList(data) {
		return request('getQuarterList', data, 'get')
	},
	getBranchList(data) {
		return request('getBranchList', data, 'get')
	},
	show(data) {
		return request('show', data, 'post')
	},
	getBranchFillList(data) {
		return request('getBranchFillList', data, 'get')
	},
	getBranchEmpList(data) {
		return request('getBranchEmpList', data, 'get')
	},
	getBranchScope(data) {
		return request('getBranchScope', data, 'get')
	},
	getShowList(data) {
		return request('getShowList', data, 'get')
	}
}
