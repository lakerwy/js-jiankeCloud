import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/info/${url}`, ...arg)

export default {
	listGroup(data) {
		return request('listGroup', data, 'get')
	},
	page(data) {
		return request('listPage', data, 'get')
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
	detailByOrgId(data) {
		return request('detailByOrgId', data, 'get')
	}
}
