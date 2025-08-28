import qs from 'qs'
import { baseRequest } from '@/utils/requestWebapp'

// 打卡班次配置
const request = (url, ...arg) => baseRequest(`/api/webapp/sys/userApplyAttendance/${url}`, ...arg)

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
	info(data) {
		return request('info', data, 'get')
	}
}
