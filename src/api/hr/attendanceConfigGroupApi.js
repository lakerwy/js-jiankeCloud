import qs from 'qs'
import { baseRequest } from '@/utils/requestWebapp'

// 考勤班次组配置
const request = (url, ...arg) => baseRequest(`/api/webapp/sys/userAttendanceConfigGroup/${url}`, ...arg)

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
	configAndUserData(data) {
		return request('configAndUserData', data, 'get')
	},
	configAndUserDataEdit(data) {
		return request('configAndUserDataEdit', data, 'post')
	}
}
