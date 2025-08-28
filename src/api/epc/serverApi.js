import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/server/${url}`, ...arg)

// epc 环境
export default {
	page(data) {
		return request('page', data, 'get')
	},
	myServer(data) {
		return request('myServer', data, 'get')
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
	transferSqlFile(data) {
		return request('transferSqlFile', data, 'post')
	}
}
