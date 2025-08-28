import { baseRequest } from '@/utils/requestWebapp'
import { baseRequest as defaultRequest } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/bidFee/${url}`, ...arg)
const requestDe = (url, ...arg) => defaultRequest(`/api/bizapp/biz/bidFee/${url}`, ...arg)

//  投标费用审批
export default {
	page(data) {
		return request('page', data, 'get')
	},

	add(data) {
		return request('add', data, 'post')
	},
	edit(data) {
		return request('edit', data, 'post')
	},
	delete(data) {
		return request('delete', data, 'post')
	},
	detail(data) {
		return request('detail', data, 'get')
	},
	// 合同关联立项列表
	projectPage(data) {
		return request('project/page', data, 'get')
	},
	// 获取冲账记录信息
	getExpList(data) {
		return request('getExpList', data, 'get')
	},

	// 生成打印Excel

	// 下载打印模板
	genExcel(data) {
		return requestDe('genExcel', data, 'post', {
			responseType: 'blob'
		})
	}
}
