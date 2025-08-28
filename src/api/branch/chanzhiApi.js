import qs from 'qs'
import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/fgs/output/${url}`, ...arg)

export default {
	page(data) {
		return request('page', data, 'get', {
			paramsSerializer: {
				serialize: function (params) {
					return qs.stringify(params, { arrayFormat: 'repeat' })
				}
			}
		})
	},
	add(data) {
		return request('add', data, 'post')
	},
	batchSave(data) {
		return request('batchSave', data, 'post')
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
	info(data) {
		return request('info', data, 'get')
	}
}
