import { baseRequest } from '@/utils/requestWebapp'

// 获取各系统扩展数据
// 采购计划
const request = (url, ...arg) => baseRequest(`/api/flwapp/flw/system/${url}`, ...arg)
export default {
	page(data) {
		return request('page', data, 'get')
	},
	detail(data) {
		return request('detail', data, 'get')
	}
}
