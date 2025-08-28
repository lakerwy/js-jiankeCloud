import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/system/${url}`, ...arg)

// 系统环境配置
export default {
	// 初始化系统配置
	initSystemConf(data) {
		return request('initSystemConf', data, 'post')
	},
	// 初始化系统
	initSystem(data) {
		return request('initSystem', data, 'post')
	}
}
