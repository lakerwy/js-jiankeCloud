import qs from 'qs'
import { baseRequest } from '@/utils/requestWebapp'

// 打卡班次配置
const request = (url, ...arg) => baseRequest(`/api/webapp/sys/userAttendanceConfig/${url}`, ...arg)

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
	},
	attendanceconfiglist(data) {
		return request('attendanceconfiglist', data, 'get')
	},
	editConfig(data) {
		return request('editConfig', data, 'post')
	},
	addlist(data) {
		return request('addlist', data, 'post')
	}
}
