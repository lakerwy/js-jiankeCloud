import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/dev/center/${url}`, ...arg)

export default {
	// 更改配置项值
	setConfig(data) {
		return request('setConfig', data, 'post')
	},
	// 获取配置项值
	getConfigByKey(data) {
		return request('getConfigByKey', data, 'get')
	}
}
