import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/ezviz/${url}`, ...arg)

export default {
	getJKToken(data) {
		return request('token', data, 'get', {
			headers: {
				'Content-Type': 'application/x-www-form-urlencoded'
			}
		})
	},
	getAllList(data) {
		return request('device/list', data, 'get', {
			headers: {
				'Content-Type': 'application/x-www-form-urlencoded'
			}
		})
	},
	getDeviceInfo(data) {
		return request('lapp/device/info', data, 'post', {
			headers: {
				'Content-Type': 'application/x-www-form-urlencoded'
			}
		})
	}
}
