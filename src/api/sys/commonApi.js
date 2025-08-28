import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/${url}`, ...arg)
export default {
	getUserDictionary(data) {
		return request('center/user/all', data, 'get')
	},
	dingtalkGoo(data) {
		return request('third/toDoDingDingApplication', data, 'post')
	}
}
