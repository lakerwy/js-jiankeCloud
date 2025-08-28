import { baseRequest } from '@/utils/requestWebapp'
import { baseRequest as Request } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/hr/goods/${url}`, ...arg)
const requestDo = (url, ...arg) => Request(`/api/webapp/sys/hr/goods/${url}`, ...arg)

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
	download(data) {
		return request('download', data, 'post', {
			responseType: 'blob'
		})
	}
}
