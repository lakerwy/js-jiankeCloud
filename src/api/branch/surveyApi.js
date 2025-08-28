import qs from 'qs'
import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/person/survey/${url}`, ...arg)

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

	edit(data) {
		return request('edit', data, 'post')
	},
	delete(data) {
		return request('delete', data)
	},
	detail(data) {
		return request('detail', data, 'get')
	},

	doAction(data) {
		return request('doAction', data, 'post')
	},
	recordDelete(data) {
		return request('record/delete', data, 'post')
	},
	recordEdit(data) {
		return request('record/edit', data, 'post')
	}
}
