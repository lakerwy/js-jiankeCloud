import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/userCenter/${url}`, ...arg)

export default {
	// 当前登录用户密码强弱【返回结果true代表密码强度弱，需要提醒用户修改】
	checkPwd(data) {
		return request('checkPwd', data, 'post')
	},
	setSecondPwd(data) {
		return request('setSecondPwd', data, 'post')
	},
	checkSecondPwd(data) {
		return request('checkSecondPwd', data, 'post')
	}
}
