import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/branchRating/${url}`, ...arg)
const requesBiz = (url, ...arg) => baseRequest(`/api/webapp/biz/branchRating/${url}`, ...arg)

export default {
	list(data) {
		return request('list', data, 'get')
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
	importData(data) {
		return requesBiz('importData', data, 'post')
	},
	setStatus(data) {
		return requesBiz('setStatus', data, 'post')
	},
	getCurPublic(data) {
		return requesBiz('getCurPublic', data, 'get')
	}
}
