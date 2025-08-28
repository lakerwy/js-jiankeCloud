import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/pan/fileRight/${url}`, ...arg)

export default {
	getRightById(data) {
		return request('getRightById', data, 'get')
	},
	getDetail(data) {
		return request('detail', data, 'get')
	},
	//根据文件Id，获取当前文件的权限列表（有设置取设置，无设置取继承的）
	rightDetail(data) {
		return request('rightDetail', data, 'get')
	},
	//设置文件夹管理员
	setManager(data) {
		return request('setManager', data, 'post')
	},
	setConfig(data) {
		return request('save', data, 'post')
	}
}
